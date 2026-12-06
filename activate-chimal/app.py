"""FitTrack · Activate + Chimal — Flask + PostgreSQL (Neon). Desarrollado por NovaTech."""
import os, io, re, json, time, hmac, hashlib, secrets, sqlite3, smtplib, threading, urllib.request
from email.message import EmailMessage
from functools import wraps
import click
from flask import Flask, g, request, jsonify, render_template, session, send_file
from werkzeug.security import generate_password_hash, check_password_hash

# --- lee .env si existe (para probar en tu computadora) ---
_env = os.path.join(os.path.dirname(__file__), ".env")
if os.path.exists(_env):
    for _l in open(_env, encoding="utf-8"):
        _l = _l.strip()
        if _l and not _l.startswith("#") and "=" in _l:
            _k, _v = _l.split("=", 1)
            os.environ.setdefault(_k.strip(), _v.strip().strip('"').strip("'"))

URI = os.environ.get("DATABASE_URL", "").strip()
if URI.startswith("postgres://"):
    URI = "postgresql://" + URI[len("postgres://"):]
PG = URI.startswith("postgresql://")
if PG and "sslmode" not in URI and not re.search(r"@(localhost|127\.0\.0\.1)", URI):
    URI += ("&" if "?" in URI else "?") + "sslmode=require"      # Neon exige SSL
SQLITE_PATH = os.environ.get("SQLITE_PATH", os.path.join(os.path.dirname(__file__), "fittrack.db"))
if PG:
    import psycopg2, psycopg2.extras

app = Flask(__name__)
app.config.update(
    SECRET_KEY=os.environ.get("SECRET_KEY", "dev-cambia-esto"),
    MAX_CONTENT_LENGTH=8 * 1024 * 1024,
    SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=bool(os.environ.get("RENDER")),
    PERMANENT_SESSION_LIFETIME=60 * 60 * 24 * 30,
)
VERIFY = os.environ.get("VERIFY_EMAIL", "1") != "0"
ADMINS = {e.strip().lower() for e in os.environ.get("ADMIN_EMAILS", "").split(",") if e.strip()}
now = lambda: int(time.time())


# ------------------------------------------------------------------ base de datos
def conn():
    if "db" not in g:
        if PG:
            g.db = psycopg2.connect(URI, connect_timeout=10)
        else:
            g.db = sqlite3.connect(SQLITE_PATH, timeout=10)
            g.db.row_factory = sqlite3.Row
    return g.db


def q(sql, args=(), one=False, write=False):
    c = conn()
    cur = c.cursor(cursor_factory=psycopg2.extras.RealDictCursor) if PG else c.cursor()
    cur.execute(sql.replace("?", "%s") if PG else sql, args)
    rows = [dict(r) for r in cur.fetchall()] if cur.description else None
    if write:
        c.commit()
    cur.close()
    return (rows[0] if rows else None) if one else rows


@app.teardown_appcontext
def _close(err):
    d = g.pop("db", None)
    if d is not None:
        if err:
            d.rollback()
        d.close()


def ddl(pg):
    pk = "SERIAL PRIMARY KEY" if pg else "INTEGER PRIMARY KEY AUTOINCREMENT"
    blob = "BYTEA" if pg else "BLOB"
    return [
        f"""CREATE TABLE IF NOT EXISTS users(id {pk}, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, age INTEGER,
            pass_hash TEXT NOT NULL, is_admin INTEGER NOT NULL DEFAULT 0, verified INTEGER NOT NULL DEFAULT 0,
            xp INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL DEFAULT '{{}}', created BIGINT NOT NULL, last_seen BIGINT NOT NULL)""",
        f"""CREATE TABLE IF NOT EXISTS codes(id {pk}, email TEXT NOT NULL, purpose TEXT NOT NULL, code_hash TEXT NOT NULL,
            expires BIGINT NOT NULL, created BIGINT NOT NULL, used INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0)""",
        "CREATE INDEX IF NOT EXISTS idx_codes ON codes(email, purpose)",
        f"""CREATE TABLE IF NOT EXISTS avisos(id {pk}, title TEXT NOT NULL, body TEXT NOT NULL, tag TEXT NOT NULL DEFAULT '',
            pinned INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 1, author TEXT NOT NULL DEFAULT '', created BIGINT NOT NULL)""",
        f"CREATE TABLE IF NOT EXISTS media(id {pk}, user_id INTEGER, mime TEXT NOT NULL, data {blob} NOT NULL, created BIGINT NOT NULL)",
    ]


def init_db():
    with app.app_context():
        for s in ddl(PG):
            try:
                q(s, write=True)
            except Exception as e:      # otro proceso ya la creó
                conn().rollback(); print("init_db:", e)


init_db()


def seed_admins():
    """Crea o actualiza cuentas admin con contraseña fija. Formato: ADMIN_ACCOUNTS=correo|clave;correo2|clave2"""
    raw = os.environ.get("ADMIN_ACCOUNTS", "")
    with app.app_context():
        for item in filter(None, (x.strip() for x in raw.split(";"))):
            email, _, pw = item.partition("|")
            email, pw = email.strip().lower(), pw.strip()
            if "@" not in email or len(pw) < 6:
                print("ADMIN_ACCOUNTS: revisa el correo y que la clave tenga 6 o más caracteres:", email)
                continue
            ADMINS.add(email)
            try:
                u = q("SELECT id FROM users WHERE email=?", (email,), one=True)
                if u:
                    q("UPDATE users SET is_admin=1, verified=1, pass_hash=? WHERE id=?", (generate_password_hash(pw), u["id"]), write=True)
                else:
                    q("INSERT INTO users(email,name,age,pass_hash,is_admin,verified,created,last_seen) VALUES(?,?,?,?,?,?,?,?)",
                      (email, email.split("@")[0].title()[:60], 30, generate_password_hash(pw), 1, 1, now(), now()), write=True)
            except Exception as e:
                conn().rollback(); print("seed_admins:", e)


seed_admins()


# ------------------------------------------------------------------ correo y códigos
def mail_on():
    return bool((os.environ.get("BREVO_API_KEY") and os.environ.get("MAIL_FROM")) or os.environ.get("MAIL_HOST"))


def _send(to, subject, html):
    try:
        if os.environ.get("BREVO_API_KEY") and os.environ.get("MAIL_FROM"):     # por HTTPS (funciona en Render)
            req = urllib.request.Request("https://api.brevo.com/v3/smtp/email", method="POST",
                data=json.dumps({"sender": {"name": "FitTrack", "email": os.environ["MAIL_FROM"]},
                                 "to": [{"email": to}], "subject": subject, "htmlContent": html}).encode(),
                headers={"api-key": os.environ["BREVO_API_KEY"], "content-type": "application/json", "accept": "application/json"})
            urllib.request.urlopen(req, timeout=15).read()
        elif os.environ.get("MAIL_HOST"):                                         # SMTP clásico
            m = EmailMessage()
            m["From"] = os.environ.get("MAIL_FROM", os.environ.get("MAIL_USER", "")); m["To"] = to; m["Subject"] = subject
            m.set_content("Abre este correo en un lector con HTML."); m.add_alternative(html, subtype="html")
            with smtplib.SMTP(os.environ["MAIL_HOST"], int(os.environ.get("MAIL_PORT", 587)), timeout=15) as s:
                s.starttls(); s.login(os.environ["MAIL_USER"], os.environ["MAIL_PASS"]); s.send_message(m)
        else:
            print(f"[CORREO SIMULADO] {to}: {subject}")
    except Exception as e:
        print("Error al enviar correo:", e)


def mail_html(msg, code):
    return (f'<div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px;border-radius:16px;background:#1F1457;color:#fff">'
            f'<h2 style="margin:0 0 8px">⚡ FitTrack</h2><p>{msg}</p>'
            f'<p style="font-size:34px;letter-spacing:8px;font-weight:bold;background:#fff;color:#1F1457;border-radius:12px;padding:12px;text-align:center">{code}</p>'
            f'<p style="color:#BDB4EE;font-size:13px">Caduca en 15 minutos. Si no fuiste tú, ignora este correo.</p>'
            f'<p style="color:#BDB4EE;font-size:12px">Desarrollado por NovaTech</p></div>')


def _h(email, purpose, code):
    return hmac.new(app.config["SECRET_KEY"].encode(), f"{email}|{purpose}|{code}".encode(), hashlib.sha256).hexdigest()


def issue_code(email, purpose):
    last = q("SELECT created FROM codes WHERE email=? AND purpose=? AND used=0 ORDER BY id DESC LIMIT 1", (email, purpose), one=True)
    if last and now() - last["created"] < 30:
        return None, "Espera unos segundos para pedir otro código."
    code = f"{secrets.randbelow(10**6):06d}"
    q("INSERT INTO codes(email,purpose,code_hash,expires,created) VALUES(?,?,?,?,?)", (email, purpose, _h(email, purpose, code), now() + 900, now()), write=True)
    msg = "Tu código para verificar tu correo es:" if purpose == "verify" else "Tu código para recuperar tu contraseña es:"
    threading.Thread(target=_send, args=(email, f"Tu código FitTrack: {code}", mail_html(msg, code)), daemon=True).start()
    return code, None


def check_code(email, purpose, code):
    c = q("SELECT * FROM codes WHERE email=? AND purpose=? AND used=0 ORDER BY id DESC LIMIT 1", (email, purpose), one=True)
    if not c or c["expires"] < now() or c["attempts"] >= 5:
        return False
    ok = hmac.compare_digest(c["code_hash"], _h(email, purpose, str(code).strip()))
    q("UPDATE codes SET attempts=attempts+1, used=? WHERE id=?", (1 if ok else 0, c["id"]), write=True)
    return ok


def dev_code(code):      # solo en tu computadora y sin correo configurado: muestra el código en pantalla
    return code if (code and not mail_on() and not os.environ.get("RENDER")) else None


# ------------------------------------------------------------------ utilidades
j = lambda d=None, c=200: (jsonify(d if d is not None else {}), c)
body = lambda: request.get_json(silent=True) or {}


def me():
    uid = session.get("uid")
    return q("SELECT * FROM users WHERE id=?", (uid,), one=True) if uid else None


def payload(u, dev=None):
    out = {"id": u["id"], "email": u["email"], "name": u["name"], "age": u["age"], "admin": bool(u["is_admin"]),
           "verified": bool(u["verified"]), "data": json.loads(u["data"] or "{}")}
    if dev:
        out["dev_code"] = dev
    return out


def login_required(f):
    @wraps(f)
    def w(*a, **k):
        if not me():
            return j({"error": "Inicia sesión"}, 401)
        return f(*a, **k)
    return w


def admin_required(f):
    @wraps(f)
    @login_required
    def w(*a, **k):
        if not me()["is_admin"]:
            return j({"error": "Solo administradores"}, 403)
        return f(*a, **k)
    return w


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/health")
def health():
    q("SELECT 1")
    return "ok"


# ------------------------------------------------------------------ cuenta
@app.post("/api/register")
def register():
    d = body()
    email = (d.get("email") or "").strip().lower(); name = (d.get("name") or "").strip()[:60]; pw = d.get("password") or ""
    try:
        age = int(d.get("age"))
    except (TypeError, ValueError):
        age = 0
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email) or not name or len(pw) < 6 or not 5 <= age <= 100:
        return j({"error": "Completa nombre, correo válido, edad (5 a 100) y contraseña de 6 o más caracteres."}, 400)
    if q("SELECT 1 FROM users WHERE email=?", (email,), one=True):
        return j({"error": "Ese correo ya tiene cuenta. Inicia sesión."}, 409)
    u = q("INSERT INTO users(email,name,age,pass_hash,is_admin,verified,created,last_seen) VALUES(?,?,?,?,?,?,?,?) RETURNING *",
          (email, name, age, generate_password_hash(pw), int(email in ADMINS), int(not VERIFY), now(), now()), one=True, write=True)
    session.permanent = True; session["uid"] = u["id"]
    code = None if u["verified"] else issue_code(email, "verify")[0]
    return j(payload(u, dev_code(code)))


@app.post("/api/login")
def login():
    d = body(); email = (d.get("email") or "").strip().lower()
    u = q("SELECT * FROM users WHERE email=?", (email,), one=True)
    if not u or not check_password_hash(u["pass_hash"], d.get("password") or ""):
        return j({"error": "Correo o contraseña incorrectos."}, 401)
    if email in ADMINS and not u["is_admin"]:
        q("UPDATE users SET is_admin=1 WHERE id=?", (u["id"],), write=True); u["is_admin"] = 1
    if not VERIFY and not u["verified"]:
        q("UPDATE users SET verified=1 WHERE id=?", (u["id"],), write=True); u["verified"] = 1
    q("UPDATE users SET last_seen=? WHERE id=?", (now(), u["id"]), write=True)
    session.permanent = True; session["uid"] = u["id"]
    code = None if u["verified"] else issue_code(email, "verify")[0]
    return j(payload(u, dev_code(code)))


@app.post("/api/logout")
def logout():
    session.clear(); return j({"ok": True})


@app.get("/api/me")
@login_required
def get_me():
    u = me(); q("UPDATE users SET last_seen=? WHERE id=?", (now(), u["id"]), write=True)
    return j(payload(u))


@app.delete("/api/me")
@login_required
def delete_me():
    u = me()
    q("DELETE FROM media WHERE user_id=?", (u["id"],), write=True); q("DELETE FROM users WHERE id=?", (u["id"],), write=True)
    session.clear(); return j({"ok": True})


@app.post("/api/verify/send")
@login_required
def verify_send():
    u = me()
    if u["verified"]:
        return j({"ok": True, "verified": True})
    code, err = issue_code(u["email"], "verify")
    return j({"error": err}, 429) if err else j({"ok": True, **({"dev_code": dev_code(code)} if dev_code(code) else {})})


@app.post("/api/verify/confirm")
@login_required
def verify_confirm():
    u = me()
    if not check_code(u["email"], "verify", body().get("code", "")):
        return j({"error": "Código incorrecto o vencido."}, 400)
    q("UPDATE users SET verified=1 WHERE id=?", (u["id"],), write=True)
    return j({"ok": True})


@app.post("/api/forgot")
def forgot():
    email = (body().get("email") or "").strip().lower(); code = None
    if q("SELECT 1 FROM users WHERE email=?", (email,), one=True):
        code = issue_code(email, "reset")[0]
    return j({"ok": True, **({"dev_code": dev_code(code)} if dev_code(code) else {})})   # misma respuesta exista o no


@app.post("/api/reset")
def reset():
    d = body(); email = (d.get("email") or "").strip().lower()
    if len(d.get("password") or "") < 6:
        return j({"error": "La contraseña necesita 6 o más caracteres."}, 400)
    if not check_code(email, "reset", d.get("code", "")):
        return j({"error": "Código incorrecto o vencido."}, 400)
    q("UPDATE users SET pass_hash=?, verified=1 WHERE email=?", (generate_password_hash(d["password"]), email), write=True)
    return j({"ok": True})


@app.put("/api/sync")
@login_required
def sync():
    u = me(); data = body().get("data")
    if not isinstance(data, dict):
        return j({"error": "Datos inválidos"}, 400)
    for k in ("pass", "admin", "verified", "uid"):
        data.pop(k, None)
    name = str(data.get("name") or u["name"])[:60]
    try:
        age = int(data.get("age")) if str(data.get("age") or "").isdigit() else u["age"]
    except ValueError:
        age = u["age"]
    q("UPDATE users SET data=?, xp=?, name=?, age=?, last_seen=? WHERE id=?",
      (json.dumps(data), int(data.get("xp") or 0), name, age, now(), u["id"]), write=True)
    return j({"ok": True})


@app.get("/api/leaderboard")
def leaderboard():
    return j([{"name": r["name"], "xp": r["xp"]} for r in q("SELECT name,xp FROM users WHERE verified=1 ORDER BY xp DESC, id LIMIT 50")])


# ------------------------------------------------------------------ fotos
@app.post("/api/upload")
@login_required
def upload():
    f = request.files.get("file")
    if not f or not (f.mimetype or "").startswith("image/"):
        return j({"error": "Sube una imagen"}, 400)
    raw = f.read(); blob = psycopg2.Binary(raw) if PG else raw
    m = q("INSERT INTO media(user_id,mime,data,created) VALUES(?,?,?,?) RETURNING id", (me()["id"], f.mimetype, blob, now()), one=True, write=True)
    return j({"url": f"/media/{m['id']}"})


@app.get("/media/<int:mid>")
def media(mid):
    m = q("SELECT mime,data FROM media WHERE id=?", (mid,), one=True)
    if not m:
        return "", 404
    return send_file(io.BytesIO(bytes(m["data"])), mimetype=m["mime"], max_age=86400)


# ------------------------------------------------------------------ avisos
def aviso(r):
    return {"id": r["id"], "title": r["title"], "body": r["body"], "tag": r["tag"], "pinned": bool(r["pinned"]),
            "published": bool(r["published"]), "author": r["author"], "created": time.strftime("%Y-%m-%d", time.gmtime(r["created"]))}


@app.get("/api/avisos")
def avisos():
    return j([aviso(r) for r in q("SELECT * FROM avisos WHERE published=1 ORDER BY pinned DESC, id DESC LIMIT 30")])


@app.get("/api/admin/avisos")
@admin_required
def adm_avisos():
    return j([aviso(r) for r in q("SELECT * FROM avisos ORDER BY pinned DESC, id DESC")])


@app.post("/api/admin/avisos")
@admin_required
def adm_aviso_new():
    d = body()
    if not (d.get("title") or "").strip() or not (d.get("body") or "").strip():
        return j({"error": "Título y contenido son obligatorios."}, 400)
    r = q("INSERT INTO avisos(title,body,tag,pinned,published,author,created) VALUES(?,?,?,?,?,?,?) RETURNING *",
          (d["title"].strip()[:150], d["body"].strip()[:2000], (d.get("tag") or "")[:30], int(bool(d.get("pinned"))), int(d.get("published", True)), me()["name"], now()), one=True, write=True)
    return j(aviso(r), 201)


@app.put("/api/admin/avisos/<int:aid>")
@admin_required
def adm_aviso_edit(aid):
    r = q("SELECT * FROM avisos WHERE id=?", (aid,), one=True)
    if not r:
        return j({"error": "No existe"}, 404)
    d = body()
    q("UPDATE avisos SET title=?, body=?, tag=?, pinned=?, published=? WHERE id=?",
      ((d.get("title") or r["title"])[:150], (d.get("body") or r["body"])[:2000], (d.get("tag", r["tag"]) or "")[:30],
       int(bool(d.get("pinned", r["pinned"]))), int(bool(d.get("published", r["published"]))), aid), write=True)
    return j({"ok": True})


@app.delete("/api/admin/avisos/<int:aid>")
@admin_required
def adm_aviso_del(aid):
    q("DELETE FROM avisos WHERE id=?", (aid,), write=True); return j({"ok": True})


# ------------------------------------------------------------------ usuarios (solo administradores)
def resumen(r, full=False):
    d = json.loads(r["data"] or "{}"); av = d.get("avatar") or ""
    out = {"id": r["id"], "name": r["name"], "email": r["email"], "age": r["age"], "city": d.get("city", ""), "xp": r["xp"],
           "level": r["xp"] // 100 + 1, "admin": bool(r["is_admin"]), "verified": bool(r["verified"]), "av": d.get("av"),
           "photo": av if av.startswith("/media/") else "", "created": time.strftime("%Y-%m-%d", time.gmtime(r["created"])), "last_seen": r["last_seen"]}
    if full:
        docs = d.get("tdocs") or {}
        out.update(gender=d.get("gender", ""), sport=d.get("sport", ""), goal=d.get("goal", ""), bio=d.get("bio", ""), ints=d.get("ints", []),
                   workouts=len(d.get("log", [])), tep=d.get("tep", []), tep_visits=len(d.get("tdays", [])), docs=sum(1 for v in docs.values() if v))
    return out


@app.get("/api/admin/users")
@admin_required
def adm_users():
    s = "%" + (request.args.get("q") or "").strip().lower() + "%"
    rows = q("SELECT * FROM users WHERE lower(name) LIKE ? OR lower(email) LIKE ? ORDER BY id DESC LIMIT 200", (s, s))
    return j([resumen(r) for r in rows])


@app.get("/api/admin/users/<int:uid>")
@admin_required
def adm_user(uid):
    r = q("SELECT * FROM users WHERE id=?", (uid,), one=True)
    return j(resumen(r, True)) if r else j({"error": "No existe"}, 404)


@app.put("/api/admin/users/<int:uid>")
@admin_required
def adm_user_edit(uid):
    if uid == me()["id"]:
        return j({"error": "No puedes cambiar tu propio rol."}, 400)
    q("UPDATE users SET is_admin=? WHERE id=?", (int(bool(body().get("admin"))), uid), write=True)
    return j({"ok": True})


@app.cli.command("make-admin")
@click.argument("email")
def make_admin(email):
    """Convierte una cuenta existente en administrador: flask --app app make-admin correo@ejemplo.com"""
    q("UPDATE users SET is_admin=1, verified=1 WHERE email=?", (email.strip().lower(),), write=True)
    print("Listo:", email)


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", 8000)))
