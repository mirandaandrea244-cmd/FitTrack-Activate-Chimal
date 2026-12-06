# FitTrack · Activate + Chimal
Entrena, crea hábitos, cumple retos y conoce el Deportivo El Tepalcate. Flask + PostgreSQL (Neon).
Desarrollado por **NovaTech**.

## Qué incluye
- Cuentas con **verificación de correo** (código de 6 dígitos) y **recuperación de contraseña**.
- **Editar perfil** en una ventana con pestañas (datos, avatar, fotos, cuerpo, colores, cuenta) y avatar por capas.
- **Tepalcate**: fotos, horario por día, actividades, plan semanal y documentos para inscribirte.
- **Recetas** paso a paso con botón para abrir YouTube y elegir el video que prefieras.
- **Administradores**: publican avisos que ven todos los usuarios y consultan los perfiles de quienes se registran.
- Fotos de perfil, portada y progreso guardadas en la base de datos.

## Estructura
```
app.py              servidor, base de datos, correo y API
schema.sql          tablas (la app las crea sola; es por si quieres verlas en Neon)
templates/index.html
static/css/styles.css
static/img/         logo y fotos del Tepalcate
static/js/          01-helpers … 17-iniciar (cada archivo tiene un tema; 11 = avatar y editar perfil,
                    12 = Tepalcate, 14 = cuenta y correo, 15 = administración, 16 = respaldo en la nube)
render.yaml, requirements.txt, .env.example
```

## 1. Probar en tu computadora
```
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # abre .env y llena tus datos (ver pasos 2 y 3)
flask --app app run --debug --port 8000
```
Abre http://127.0.0.1:8000 en Chrome o Safari. Sin `DATABASE_URL` usa un archivo SQLite local.
Sin correo configurado, el código de verificación aparece **en pantalla** (modo prueba, solo en tu computadora).

## 2. Base de datos en Neon
1. Entra a neon.tech, crea un proyecto y copia la cadena de conexión (Connect > Connection string).
2. Pégala en `.env` como `DATABASE_URL=...` (y luego en Render). Las tablas se crean solas al arrancar.

## 3. Correos (verificación y recuperar contraseña)
Render puede bloquear SMTP en el plan gratis, por eso se usa **Brevo por HTTPS**:
1. Crea una cuenta en brevo.com, verifica un correo remitente (Senders) y crea una API key.
2. Pon `BREVO_API_KEY` y `MAIL_FROM` (el remitente verificado) en `.env` y en Render.
Si algo falla con el correo el día de la entrega, pon `VERIFY_EMAIL=0` y la app deja de pedir el código.

## 4. Administradores
- Pon sus correos en `ADMIN_EMAILS` (separados por coma). Al registrarse o iniciar sesión con ese correo, la cuenta es admin y ve el botón 🛠️.
- También puedes convertir una cuenta existente: `flask --app app make-admin correo@ejemplo.com`
  o, desde el panel 🛠️ > Usuarios > Ver perfil > "Hacer admin".

## 5. GitHub
```
git init && git add . && git commit -m "FitTrack por NovaTech"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/fittrack.git
git push -u origin main
```
El archivo `.env` no se sube (está en `.gitignore`).

## 6. Render
1. render.com > New > Blueprint > elige tu repositorio (usa `render.yaml`).
2. En Environment llena: `DATABASE_URL`, `ADMIN_EMAILS`, `BREVO_API_KEY`, `MAIL_FROM`.
3. Abre la URL que te da Render. Revisa `/health` si algo no carga.
