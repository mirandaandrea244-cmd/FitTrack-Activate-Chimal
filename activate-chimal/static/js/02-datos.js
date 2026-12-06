/* FitTrack · datos fijos: personas de ejemplo, ejercicios, retos, recetas, soporte, insignias */
const COVERS=['linear-gradient(120deg,#7B2FF7,#FF2E93)','linear-gradient(120deg,#FF8A00,#FF2E93)','linear-gradient(120deg,#00B4FF,#7B2FF7)','linear-gradient(120deg,#00E5A0,#00B4FF)','linear-gradient(120deg,#FFD600,#FF8A00)','linear-gradient(120deg,#FF2E93,#7B2FF7,#00E5FF)'];


const ICON={Fuerza:'💪',Cardio:'🏃',Core:'🔥',Yoga:'🧘',Baile:'💃','K-Pop':'🎤'},LV=['','Fácil','Medio','Difícil'],CATS=['Todos','K-Pop','Fuerza','Cardio','Core','Yoga','Baile'];
const EX=[
['e1','Sentadillas','Fuerza','Piernas y glúteos',1,6,'Pies al ancho de hombros, baja como si te sentaras y sube empujando con los talones.'],
['e2','Flexiones','Fuerza','Pecho y brazos',2,7,'Cuerpo recto, baja el pecho al suelo y empuja. Apoya las rodillas si es muy difícil.'],
['e3','Zancadas','Fuerza','Piernas',2,6,'Da un paso largo, baja la rodilla de atrás casi al suelo y regresa. Alterna piernas.'],
['e4','Fondos en silla','Fuerza','Tríceps',2,5,'Apoya las manos en una silla firme, baja doblando los codos y sube.'],
['e5','Puente de glúteos','Fuerza','Glúteos y espalda baja',1,4,'Acostado con rodillas dobladas, sube la cadera apretando glúteos y baja lento.'],
['e6','Jumping jacks','Cardio','Cuerpo completo',1,8,'Salta abriendo piernas y brazos a la vez, y vuelve a cerrar.'],
['e7','Burpees','Cardio','Cuerpo completo',3,10,'Baja al suelo, haz una flexión, regresa de pie y salta con los brazos arriba.'],
['e8','Mountain climbers','Cardio','Core y piernas',2,9,'En posición de plancha, lleva las rodillas al pecho rápido, una y otra.'],
['e9','Rodillas altas','Cardio','Piernas y core',1,8,'Trota en el lugar subiendo las rodillas hasta la cadera.'],
['e10','Plancha','Core','Abdomen y espalda',2,4,'Antebrazos en el suelo, cuerpo en línea recta. Aprieta el abdomen y respira.'],
['e11','Abdominales bicicleta','Core','Abdomen',2,5,'Acostado, lleva el codo a la rodilla contraria pedaleando en el aire.'],
['e12','Elevación de piernas','Core','Abdomen bajo',2,4,'Acostado, sube las piernas rectas hasta 90° y bájalas sin tocar el suelo.'],
['e13','Saludo al sol','Yoga','Cuerpo completo',1,3,'Secuencia fluida: brazos arriba, flexión al frente, plancha y perro boca abajo.'],
['e14','Postura del guerrero','Yoga','Piernas y equilibrio',1,3,'Paso largo, rodilla delantera doblada y brazos extendidos. Mantén 30 s por lado.'],
['e15','Zumba básica','Baile','Cardio divertido',1,7,'Pasos laterales, giros y movimiento de cadera al ritmo de tu música favorita.'],
['e16','Baile libre','Baile','Cardio divertido',1,6,'Pon tu canción favorita y muévete sin parar. ¡Cuenta como entrenamiento!'],
['e17','Saltar la cuerda','Cardio','Piernas y coordinación',2,11,'Salta con la punta de los pies, codos pegados y las muñecas haciendo el giro.'],
['e18','K-pop dance workout','K-Pop','Cardio y coordinación',2,9,'Baila coreografías de K-pop como si fuera cardio. Sigue el video y no te preocupes por hacerlo perfecto.','bomfit 봄핏 kpop dance workout'],
['e19','K-pop abdomen y brazos','K-Pop','Core y brazos',2,8,'Baile con movimientos para trabajar abdomen y brazos al ritmo de K-pop.','bomfit 봄핏 kpop abs workout'],
['e20','K-pop calentamiento suave','K-Pop','Cuerpo completo',1,5,'Movimientos suaves al ritmo de K-pop para activar el cuerpo antes de entrenar.','bomfit 봄핏 kpop warm up']];
const exById=id=>EX.find(e=>e[0]===id);
const RETOS=[
 {id:'r1',t:'30 días de sentadillas',d:'Haz sentadillas todos los días y sube 10 repeticiones cada semana.',n:30},
 {id:'r2',t:'10 000 pasos al día',d:'Camina hasta llegar a 10 000 pasos. Sube escaleras y baja un paradero antes.',n:14},
 {id:'r3',t:'Plancha de 1 minuto',d:'Mantén la plancha 60 segundos con la espalda recta.',n:21},
 {id:'r4',t:'Una semana sin refresco',d:'Cambia el refresco por agua o agua con limón.',n:7},
 {id:'r5',t:'Estiramientos diarios',d:'Estira 10 minutos al despertar o antes de dormir.',n:15},
 {id:'r6',t:'Dormir 8 horas',d:'Acuéstate temprano y deja el celular lejos de la cama.',n:10},
 {id:'r7',t:'14 días de K-pop dance',d:'Baila una coreografía de K-pop cada día. Cuenta como cardio.',n:14},
 {id:'r8',t:'Una fruta al día',d:'Come al menos una fruta todos los días durante una semana.',n:7}];
const HAB=['Tomar 2 litros de agua','Dormir 8 horas','30 minutos de actividad','Comer fruta o verdura','Estirar 5 minutos','Caminar después de comer'];
const REC=[
 {id:'c1',t:'Avena con plátano y canela',tp:'Desayuno',min:10,kc:320,ing:'½ taza de avena, 1 plátano, 1 taza de leche o agua, canela',pas:'Cuece la avena con la leche 5 minutos. Agrega el plátano en rodajas y la canela.'},
 {id:'c2',t:'Ensalada de garbanzos',tp:'Comida',min:15,kc:380,ing:'1 lata de garbanzos, tomate, pepino, cebolla morada, limón, aceite de oliva',pas:'Pica las verduras, mezcla con los garbanzos y aliña con limón, aceite y sal.'},
 {id:'c3',t:'Tacos de pollo a la plancha',tp:'Comida',min:25,kc:450,ing:'Pechuga, tortillas de maíz, lechuga, jitomate, limón',pas:'Dora la pechuga en tiras sin mucho aceite. Sirve en tortillas con verdura fresca.'},
 {id:'c4',t:'Licuado de fresa y yogur',tp:'Snack',min:5,kc:210,ing:'1 taza de fresas, 1 yogur natural, hielo, 1 cdta de miel',pas:'Licúa todo hasta que quede cremoso. Tómalo después de entrenar.'},
 {id:'c5',t:'Huevos revueltos con espinaca',tp:'Desayuno',min:10,kc:280,ing:'2 huevos, un puñado de espinaca, tomate, sal y pimienta',pas:'Saltea la espinaca y el tomate 2 minutos, agrega los huevos y revuelve hasta que cuajen.'},
 {id:'c6',t:'Sopa de verduras y lentejas',tp:'Cena',min:30,kc:340,ing:'½ taza de lentejas, zanahoria, calabacita, apio, ajo, caldo',pas:'Cuece las lentejas con el caldo 20 minutos, agrega las verduras picadas y cocina 10 minutos más.'},
 {id:'c7',t:'Yogur con fruta y nueces',tp:'Snack',min:3,kc:230,ing:'1 yogur natural, fruta picada, 1 puñado de nueces',pas:'Sirve el yogur, agrega la fruta y las nueces encima.'}];
const TIPS=['Calienta 5 minutos antes de entrenar: previenes lesiones.','Dormir bien es parte del entrenamiento: tus músculos se recuperan de noche.','Empieza con poco. Es mejor 15 minutos diarios que 2 horas una vez al mes.','Toma agua antes, durante y después de moverte.','Entrena con alguien: es más fácil no faltar.','Un día de descanso a la semana también cuenta como progreso.','Cuida tu postura: calidad antes que cantidad.','Celebra cada avance, por pequeño que sea.'];
const RE=['❤️','💪','🔥','👏'],QK=['💪 ¿Entrenamos hoy?','🔥 ¡Vamos con todo!','🥗 ¿Qué comiste hoy?','🏆 Te reto a un reto'];



const SUPR=[
[/acoso|acosa|insult|ofens|amenaz|bullying|molest|abus/,'Lamento que estés pasando por esto, no tienes que soportarlo. Habla con un adulto de confianza (familia, docente o personal del deportivo) y no respondas a quien te agrede. Si hay amenazas o peligro inmediato, llama al 911. En 🧠 Prevención hay líneas de ayuda.'],
[/youtube|video|enlace|link/,'En Entrenar usa "Buscar videos": escribe lo que quieres ver y elige uno. Si no carga dentro de la app, usa "Abrir en YouTube". Abre la app en tu navegador (no dentro de otra app).'],
[/foto|portada|avatar|imagen|subir|archivo/,'En Perfil usa "Cambiar foto" o "Cambiar portada", y en "Mi avatar" arma tu personaje. Para guardar fotos de tu progreso usa "Mis fotos". Si no sube, abre la app en Chrome o Safari, permite el acceso a archivos y prueba con JPG o PNG.'],
[/tepalcate|deportivo|inscrib|document|horario|actividad/,'En la pestaña 🏟️ Tepalcate están el horario, las actividades y la lista de documentos para inscribirte. Confirma el horario de cada clase con la administración.'],
[/color|tema|fondo/,'En Perfil > Color de la app hay 12 temas y puedes crear tu propio degradado.'],
[/contrase|clave|sesi/,'Por ahora, para cambiar tu contraseña abre un ticket y te ayudamos.'],
[/reto/,'En Retos pulsa "Unirme" y luego "Marcar hoy" una vez al día.'],
[/xp|nivel|punto/,'Ganas XP al entrenar, marcar hábitos, tomar agua y cumplir retos. Cada 100 XP subes de nivel.'],
[/error|falla|no funciona|bug/,'Lamentamos el problema. Recarga la página y, si sigue, envía un ticket con los detalles.']];
const FAQ=[['¿Cómo veo videos de los ejercicios?','En Entrenar usa Buscar videos o toca un ejercicio. Si no carga dentro de la app, usa Abrir en YouTube.'],['¿Cómo subo de nivel?','Cada acción (entrenar, hábitos, agua, retos) da XP. Cada 100 XP subes un nivel.'],['¿Cómo cambio mi foto, portada o avatar?','En Perfil: Cambiar foto, Cambiar portada o Mi avatar.'],['¿Qué necesito para inscribirme al Tepalcate?','En la pestaña Tepalcate está la lista de documentos con casillas para ir marcándolos.'],['¿Qué hago si me siento mal o alguien me molesta?','Habla con un adulto de confianza. En 🧠 Prevención hay teléfonos de ayuda; en peligro inmediato llama al 911.'],['¿Se guardan mis datos?','Sí, en este dispositivo y en la nube cuando hay internet.']];
const BADGES=[['🥇','Primer entreno',u=>u.log.length>=1],['💧','Hidratado',u=>Object.values(u.water).some(v=>v>=8)],['🔥','Racha de 3',u=>streak(u)>=3],['🏆','Retador',u=>Object.keys(u.ch).some(k=>u.ch[k].d>=RETOS.find(r=>r.id===k).n)],['🥗','Chef',u=>u.favs.length>=2],['🏟️','Del Tepalcate',u=>(u.tep||[]).length>=1],['⭐','Nivel 5',u=>lvl(u).n>=5],['😴','Buen sueño',u=>Object.values(u.sleep).some(v=>v>=7)],['🎤','K-popper',u=>u.log.some(l=>/K-pop/.test(l.n))]];
