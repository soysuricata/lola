/* ==========================================
   LOLA - Clases de Lenguaje 4° Básico
   15 clases alineadas con MINEDUC
   ========================================== */

const CLASES = {
    // ===== OA4: COMPRENSIÓN DE NARRACIONES =====
    "OA4_L1_elefantito": {
        oa: "OA4", titulo: "El elefantito curioso", leccion: 1, personaje: "Taylor Swift",
        proposito: "Hoy vamos a leer un cuento y aprender a entender historias identificando personajes, el problema y cómo se resuelve. Esto te ayudará a disfrutar más los libros y entender las canciones de Taylor Swift que también cuentan historias.",
        texto: {
            titulo: "El elefantito curioso",
            autor: "Rudyard Kipling (Adaptación)",
            contenido: `<p>Hace mucho, mucho tiempo, los elefantes no tenían trompa, solo tenían una nariz un poco oscura y curva, del tamaño de una bota.</p>
<p>Un día, un pequeño elefante que era muy curioso, les preguntó a sus padres: —Papás, ¿qué come el cocodrilo?</p>
<p>Pero sus padres estaban cansados de tantas preguntas y no le contestaron. Entonces, el elefantito se fue donde el pájaro Kolokolo.</p>
<p>—Anda a la orilla del gran río Limpopo, que tiene aguas verdosas. Allí lo averiguarás tú mismo —le respondió el pájaro.</p>
<p>El elefantito caminó y caminó hasta el río. En la orilla tropezó con un tronco caído. ¡Pero era en realidad un cocodrilo!</p>
<p>—¿Podría decirme qué come usted? —preguntó el elefantito con muy buenos modales.</p>
<p>—Acércate un poco más y te lo diré al oído —respondió el cocodrilo.</p>
<p>El elefantito puso la cabeza junto a la boca del cocodrilo y... ¡el cocodrilo lo agarró de la nariz!</p>
<p>—¡Creo que empezaré tragándome un elefante! —dijo el cocodrilo sin soltar la nariz.</p>
<p>Una serpiente boa que estaba cerca le gritó: —¡Tira hacia atrás con todas tus fuerzas!</p>
<p>El elefantito tiró y tiró. La nariz se le empezó a alargar y alargar. Finalmente, el cocodrilo soltó la nariz. ¡Pero ya no volvió a su tamaño normal!</p>
<p>—¡Ya verás que te será útil! —le dijo la boa.</p>
<p>En ese momento, una mosca se posó en su lomo y levantó la trompa y la espantó. Luego sintió hambre, alargó la trompa, agarró hierbas y se las llevó a la boca.</p>
<p>Desde ese día, todos los elefantes tienen trompa, igual que aquel curioso elefantito.</p>`
        },
        preguntas: [
            {
                texto: "¿Por qué el elefantito fue al río Limpopo?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Porque tenía sed y quería beber agua", correcta: false },
                    { letra: "B", texto: "Porque quería saber qué come el cocodrilo", correcta: true },
                    { letra: "C", texto: "Porque sus padres lo mandaron de paseo", correcta: false },
                    { letra: "D", texto: "Porque quería nadar con la serpiente boa", correcta: false }
                ],
                explicacion: "El cuento dice que el elefantito quería saber qué come el cocodrilo, y el pájaro Kolokolo le dijo que fuera al río Limpopo para averiguarlo."
            },
            {
                texto: "¿Qué pasó cuando el cocodrilo agarró la nariz del elefantito?",
                indicador: "Determinar consecuencias",
                opciones: [
                    { letra: "A", texto: "La nariz se puso de color verde", correcta: false },
                    { letra: "B", texto: "La nariz se alargó y se convirtió en trompa", correcta: true },
                    { letra: "C", texto: "El elefantito perdió su nariz", correcta: false },
                    { letra: "D", texto: "El cocodrilo se quedó dormido", correcta: false }
                ],
                explicacion: "Cuando el elefantito tiró hacia atrás para escapar, su nariz se estiró tanto que se convirtió en trompa."
            },
            {
                texto: "¿Cómo era el elefantito? ¿Qué característica lo define?",
                indicador: "Describir personajes",
                opciones: [
                    { letra: "A", texto: "Era muy miedoso y no le gustaba explorar", correcta: false },
                    { letra: "B", texto: "Era muy curioso y hacía muchas preguntas", correcta: true },
                    { letra: "C", texto: "Era muy enojón y peleaba con todos", correcta: false },
                    { letra: "D", texto: "Era muy dormilón y no hacía nada", correcta: false }
                ],
                explicacion: "El cuento dice que el elefantito era muy curioso. Esa curiosidad lo llevó a vivir esta aventura."
            },
            {
                texto: "¿Cuál fue el problema principal y cómo se resolvió?",
                indicador: "Identificar problema-solución",
                opciones: [
                    { letra: "A", texto: "El problema fue la sed y se resolvió bebiendo agua", correcta: false },
                    { letra: "B", texto: "El cocodrilo quería comérselo y se resolvió tirando hasta escapar", correcta: true },
                    { letra: "C", texto: "Se perdió y la boa lo llevó a casa", correcta: false },
                    { letra: "D", texto: "No encontró al cocodrilo", correcta: false }
                ],
                explicacion: "El problema fue que el cocodrilo intentó comerse al elefantito. Se resolvió cuando tiró hacia atrás con ayuda de la boa hasta escapar."
            }
        ]
    },
    
    "OA4_L1_alicia": {
        oa: "OA4", titulo: "Alicia cayendo por la madriguera", leccion: 1, personaje: "Taylor Swift",
        proposito: "Vamos a leer un fragmento de una novela famosa. Aprenderemos a identificar qué siente y piensa el personaje principal.",
        texto: {
            titulo: "Alicia cayendo por la madriguera",
            autor: "Lewis Carroll (Adaptación)",
            contenido: `<p>Alicia estaba aburrida de estar sentada con su hermana a la orilla del río, sin tener nada que hacer. Había hojeado el libro que su hermana estaba leyendo, pero no tenía dibujos ni diálogos. "¿De qué sirve un libro sin dibujos ni diálogos?", pensó Alicia.</p>
<p>Estaba pensando en eso, cuando de pronto pasó corriendo frente a ella un conejo blanco de ojos rosados. No había nada muy extraordinario en esto, ni tampoco le pareció extraño oír que el conejo se decía a sí mismo: "¡Dios mío! ¡Voy a llegar muy tarde!".</p>
<p>Pero cuando el conejo sacó un reloj del bolsillo del chaleco, Alicia se levantó de un salto, porque comprendió que ella nunca había visto un conejo con chaleco ni con reloj. Muerta de curiosidad, se puso a correr detrás del conejo y llegó justo a tiempo para ver que se metía dentro de una madriguera.</p>
<p>Un rato después, Alicia también se metía dentro de la madriguera, sin pensar en cómo se las arreglaría para salir de ahí.</p>
<p>Al principio, la madriguera era recta como un túnel, pero de pronto se hundió bruscamente. Alicia no tuvo tiempo de detenerse y se encontró cayendo por lo que parecía un pozo muy profundo.</p>
<p>Mientras caía, tuvo tiempo de mirar a su alrededor. Las paredes del pozo estaban cubiertas de estantes con libros. Atrapó un frasco que decía "mermelada de naranja", pero vio con desilusión que estaba vacío.</p>
<p>"¡Bueno!", pensó Alicia, "después de una caída como esta, rodar por las escaleras me parecerá algo sin importancia. ¡Qué valiente me encontrarán todos!".</p>
<p>Abajo, abajo, abajo. ¿Nunca terminaría de caer? De pronto, ¡cataplúm!, fue a dar sobre un montón de hojas secas. Había terminado de caer.</p>`
        },
        preguntas: [
            {
                texto: "¿Por qué Alicia decidió seguir al conejo?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Porque el conejo le pidió que lo siguiera", correcta: false },
                    { letra: "B", texto: "Porque nunca había visto un conejo con chaleco y reloj", correcta: true },
                    { letra: "C", texto: "Porque su hermana se lo ordenó", correcta: false },
                    { letra: "D", texto: "Porque quería encontrar mermelada", correcta: false }
                ],
                explicacion: "El texto dice que Alicia comprendió que nunca había visto un conejo con chaleco ni reloj, y eso despertó su curiosidad."
            },
            {
                texto: "¿Cómo se sentía Alicia al inicio del cuento?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Estaba muy feliz leyendo", correcta: false },
                    { letra: "B", texto: "Estaba aburrida sin nada que hacer", correcta: true },
                    { letra: "C", texto: "Estaba asustada del conejo", correcta: false },
                    { letra: "D", texto: "Estaba enojada con su hermana", correcta: false }
                ],
                explicacion: "El texto comienza diciendo que Alicia estaba aburrida de estar sentada sin nada que hacer."
            },
            {
                texto: "¿Qué pensó Alicia mientras caía por el pozo?",
                indicador: "Describir personajes",
                opciones: [
                    { letra: "A", texto: "Que iba a llorar de miedo", correcta: false },
                    { letra: "B", texto: "Que después de esto, caer por escaleras sería fácil", correcta: true },
                    { letra: "C", texto: "Que quería volver con su hermana", correcta: false },
                    { letra: "D", texto: "Que el conejo era malo", correcta: false }
                ],
                explicacion: "Alicia pensó que después de esta caída, rodar por escaleras le parecería algo sin importancia. Esto muestra que era valiente."
            },
            {
                texto: "¿Qué característica comparten Alicia y el elefantito del cuento anterior?",
                indicador: "Comparar personajes",
                opciones: [
                    { letra: "A", texto: "Ambos son muy miedosos", correcta: false },
                    { letra: "B", texto: "Ambos son muy curiosos", correcta: true },
                    { letra: "C", texto: "Ambos viven en el río", correcta: false },
                    { letra: "D", texto: "Ambos tienen trompa", correcta: false }
                ],
                explicacion: "Tanto Alicia como el elefantito son muy curiosos. Esa curiosidad los lleva a vivir aventuras."
            }
        ]
    },
    
    "OA4_L7_picapedrero": {
        oa: "OA4", titulo: "El rey y el picapedrero", leccion: 7, personaje: "Taylor Swift",
        proposito: "Vamos a leer un cuento que tiene una enseñanza importante. Aprenderemos a identificar qué quiere decir la historia.",
        texto: {
            titulo: "El rey y el picapedrero",
            autor: "Cuento tradicional",
            contenido: `<p>Hace muchos años, en un hermoso castillo al lado de una montaña, vivían los reyes con su hija Teresa. Un día, la princesa Teresa conoció a un picapedrero llamado Pedro que trabajaba sacando piedras de la montaña.</p>
<p>Teresa y Pedro se enamoraron y decidieron casarse. Al enterarse, el rey y la reina se enojaron muchísimo y le dijeron a la princesa: "Una princesa como tú no debe casarse con un simple picapedrero, sino con la persona más poderosa de la Tierra".</p>
<p>El rey convocó a todos los sabios del reino para que le dijeran quién era el más poderoso. Los sabios dijeron: "El ser más poderoso es el sol, porque nos da luz y calor".</p>
<p>El rey llamó al sol y le dijo: "Cásate con mi hija". El sol respondió: "La nube es más poderosa que yo, porque cuando se pone delante de mí no deja pasar mis rayos".</p>
<p>Entonces llamaron a la nube. La nube contestó: "El viento es más poderoso que yo, porque cuando sopla me mueve de un lado a otro".</p>
<p>Llamaron al viento. El viento contestó: "La montaña es más poderosa que yo, porque me detiene y no la puedo mover".</p>
<p>El rey fue a visitar a la montaña. La montaña respondió: "¡El picapedrero es más poderoso que yo!, porque todos los días saca un pedacito de mi cuerpo y yo no puedo hacer nada".</p>
<p>Entonces, el rey comprendió que todos los seres tienen algo valioso. Así permitió que su hija se casara con el picapedrero y fueron felices juntos.</p>`
        },
        preguntas: [
            {
                texto: "¿Por qué el rey no quería que Teresa se casara con Pedro?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Porque Pedro era malo con Teresa", correcta: false },
                    { letra: "B", texto: "Porque pensaba que un picapedrero no era importante", correcta: true },
                    { letra: "C", texto: "Porque Pedro vivía muy lejos", correcta: false },
                    { letra: "D", texto: "Porque Teresa era muy joven", correcta: false }
                ],
                explicacion: "El rey pensaba que su hija debía casarse con 'la persona más poderosa', no con un 'simple picapedrero'."
            },
            {
                texto: "¿Por qué el sol dijo que la nube era más poderosa?",
                indicador: "Determinar consecuencias",
                opciones: [
                    { letra: "A", texto: "Porque la nube es más grande", correcta: false },
                    { letra: "B", texto: "Porque la nube puede tapar los rayos del sol", correcta: true },
                    { letra: "C", texto: "Porque la nube hace llover", correcta: false },
                    { letra: "D", texto: "Porque la nube vuela más alto", correcta: false }
                ],
                explicacion: "El sol dijo que cuando la nube se pone delante de él, no deja pasar sus rayos."
            },
            {
                texto: "¿Qué enseñanza tiene este cuento?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Que los reyes siempre tienen razón", correcta: false },
                    { letra: "B", texto: "Que todas las personas tienen algo valioso", correcta: true },
                    { letra: "C", texto: "Que las montañas son muy fuertes", correcta: false },
                    { letra: "D", texto: "Que el sol es el más poderoso", correcta: false }
                ],
                explicacion: "El cuento enseña que todos los seres tienen algo valioso, incluso un simple trabajador como el picapedrero."
            },
            {
                texto: "¿Cómo cambió el rey al final del cuento?",
                indicador: "Describir personajes",
                opciones: [
                    { letra: "A", texto: "Se volvió más enojón", correcta: false },
                    { letra: "B", texto: "Comprendió que se había equivocado", correcta: true },
                    { letra: "C", texto: "Decidió ser picapedrero", correcta: false },
                    { letra: "D", texto: "Se fue del castillo", correcta: false }
                ],
                explicacion: "Al final, el rey comprendió que todos los seres tienen algo valioso y permitió el matrimonio."
            }
        ]
    },

    // ===== OA5: COMPRENSIÓN DE POEMAS =====
    "OA5_L4_universo": {
        oa: "OA5", titulo: "El universo canta", leccion: 4, personaje: "Taylor Swift",
        proposito: "Hoy vamos a leer un poema y descubrir cómo los poetas usan palabras especiales para hacer que las cosas parezcan personas. A esto le llamamos personificación.",
        texto: {
            titulo: "El universo canta",
            autor: "Catherine Villaseñor Araya",
            contenido: `<p style="text-align: center; font-style: italic;">
Canta el río que entre rocas<br>
se desliza bullicioso,<br>
canta hasta llegar al valle<br>
donde duerme silencioso.<br><br>

Canta el árbol junto al viento<br>
que implacable lo sacude,<br>
y cantan las avecillas<br>
como alcanzando las nubes.<br><br>

Canta el trigal en el campo,<br>
mientras el sol dora la espiga,<br>
el pastor canta en el monte<br>
con su rebaño en la cima.<br><br>

Canta el mar mientras las olas<br>
van danzando lentamente,<br>
los peces... ellos no cantan,<br>
solo danzan suavemente.
</p>`
        },
        preguntas: [
            {
                texto: "¿Qué elementos de la naturaleza 'cantan' según el poema?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Solo las avecillas", correcta: false },
                    { letra: "B", texto: "El río, el árbol, el trigal, el mar y las avecillas", correcta: true },
                    { letra: "C", texto: "Solo el pastor", correcta: false },
                    { letra: "D", texto: "Los peces y las olas", correcta: false }
                ],
                explicacion: "El poema menciona que cantan el río, el árbol, las avecillas, el trigal y el mar."
            },
            {
                texto: "Cuando el poema dice que 'el río canta', ¿qué recurso literario está usando?",
                indicador: "Identificar lenguaje figurado",
                opciones: [
                    { letra: "A", texto: "Comparación", correcta: false },
                    { letra: "B", texto: "Personificación (dar cualidades humanas a cosas)", correcta: true },
                    { letra: "C", texto: "Exageración", correcta: false },
                    { letra: "D", texto: "Rima", correcta: false }
                ],
                explicacion: "Cuando decimos que el río 'canta' estamos dándole una cualidad humana (cantar). Esto se llama personificación."
            },
            {
                texto: "El poema dice que las avecillas cantan 'como alcanzando las nubes'. ¿Qué recurso usa?",
                indicador: "Identificar comparación",
                opciones: [
                    { letra: "A", texto: "Comparación (usa la palabra 'como')", correcta: true },
                    { letra: "B", texto: "Metáfora", correcta: false },
                    { letra: "C", texto: "Personificación", correcta: false },
                    { letra: "D", texto: "Exageración", correcta: false }
                ],
                explicacion: "Es una comparación porque usa la palabra 'como' para decir que las aves cantan de una manera que parece que quieren llegar a las nubes."
            },
            {
                texto: "¿Qué hacen los peces según el poema?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Cantan muy fuerte", correcta: false },
                    { letra: "B", texto: "Danzan suavemente", correcta: true },
                    { letra: "C", texto: "Duermen en el valle", correcta: false },
                    { letra: "D", texto: "Vuelan como aves", correcta: false }
                ],
                explicacion: "El poema dice que los peces no cantan, solo danzan suavemente."
            },
            {
                texto: "¿Qué significa que 'el sol dora la espiga'?",
                indicador: "Explicar versos",
                opciones: [
                    { letra: "A", texto: "Que el sol le pone oro a la espiga", correcta: false },
                    { letra: "B", texto: "Que el sol hace que la espiga se vea dorada/amarilla", correcta: true },
                    { letra: "C", texto: "Que el sol destruye la espiga", correcta: false },
                    { letra: "D", texto: "Que el sol esconde la espiga", correcta: false }
                ],
                explicacion: "Cuando el sol ilumina el trigo, las espigas se ven de color dorado. El poeta usa esta imagen bella."
            }
        ]
    },

    // ===== OA6: TEXTOS NO LITERARIOS =====
    "OA6_L2_hormigas": {
        oa: "OA6", titulo: "Expo Hormigas: Comunicación y sociedad", leccion: 2, personaje: "Taylor Swift",
        proposito: "Hoy vamos a leer una noticia. Aprenderemos a encontrar información importante y entender para qué sirve este tipo de texto.",
        texto: {
            titulo: "Expo Hormigas: Comunicación y sociedad",
            autor: "Explora Conicyt (Adaptación)",
            contenido: `<p><strong>Se presentará en Hijuelas hasta el 14 de septiembre</strong></p>
<p>La exposición "Hormigas: Comunicación y sociedad" del Programa Explora Conicyt viaja por toda la Región de Valparaíso y llega ahora a la comuna de Hijuelas.</p>
<p>Esta exposición muestra la asombrosa forma de vida y comunicación de las hormigas, los más exitosos insectos sociales que habitan la Tierra.</p>
<p>En la exposición se pueden ver afiches y realizar actividades para saber quiénes son estos diminutos seres, cómo se relacionan con amigos y enemigos, y cómo los afecta la presencia del ser humano.</p>
<p>La exposición es especialmente interesante para niñas y niños de enseñanza básica, pero también jóvenes y adultos están invitados a participar en este evento científico y cultural.</p>
<p><strong>Lugar:</strong> Edificio de la Municipalidad de Hijuelas (Manuel Rodríguez 1665)</p>
<p><strong>Fecha:</strong> Desde el 1° hasta el 14 de septiembre</p>
<p><strong>Horario:</strong> Todos los días entre las 9:00 y las 19:00 horas</p>`
        },
        preguntas: [
            {
                texto: "¿Cuál es el propósito de este texto?",
                indicador: "Identificar propósito del texto",
                opciones: [
                    { letra: "A", texto: "Contar un cuento sobre hormigas", correcta: false },
                    { letra: "B", texto: "Informar sobre una exposición y cómo visitarla", correcta: true },
                    { letra: "C", texto: "Enseñar a cuidar hormigas", correcta: false },
                    { letra: "D", texto: "Explicar cómo se construye un hormiguero", correcta: false }
                ],
                explicacion: "Este texto es una noticia que informa sobre una exposición e indica dónde y cuándo visitarla."
            },
            {
                texto: "¿Dónde se realiza la exposición?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "En un museo de insectos", correcta: false },
                    { letra: "B", texto: "En la Municipalidad de Hijuelas", correcta: true },
                    { letra: "C", texto: "En una escuela de Valparaíso", correcta: false },
                    { letra: "D", texto: "En un parque natural", correcta: false }
                ],
                explicacion: "El texto dice que la exposición está en el edificio de la Municipalidad de Hijuelas."
            },
            {
                texto: "¿Por qué las hormigas son llamadas 'los más exitosos insectos sociales'?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Porque son muy grandes", correcta: false },
                    { letra: "B", texto: "Porque viven y trabajan juntas organizadamente", correcta: true },
                    { letra: "C", texto: "Porque vuelan muy rápido", correcta: false },
                    { letra: "D", texto: "Porque viven solas", correcta: false }
                ],
                explicacion: "Las hormigas son 'sociales' porque viven en grupos organizados donde se comunican y trabajan juntas."
            },
            {
                texto: "¿Quiénes pueden visitar la exposición?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Solo niños de enseñanza básica", correcta: false },
                    { letra: "B", texto: "Solo adultos interesados en ciencia", correcta: false },
                    { letra: "C", texto: "Niños, jóvenes y adultos", correcta: true },
                    { letra: "D", texto: "Solo científicos", correcta: false }
                ],
                explicacion: "El texto dice que es especialmente para niños, pero también jóvenes y adultos están invitados."
            }
        ]
    },

    // ===== OA4 ADICIONALES: AMBIENTES Y OPINIONES =====
    "OA4_L13_balseo": {
        oa: "OA4", titulo: "El balseo de las almas", leccion: 13, personaje: "Taylor Swift",
        proposito: "Hoy leeremos una leyenda chilota. Aprenderemos a describir el ambiente donde ocurre la historia y a opinar sobre las acciones de los personajes.",
        texto: {
            titulo: "El balseo de las almas",
            autor: "Leyenda chilota (Adaptación)",
            contenido: `<p>Se dice que en Castro las almas de los muertos deben esperar a orillas del lago Cucao a que llegue la balsa de un barquero fantasma, encargado de llevarlas hasta la orilla opuesta, hacia el lado de la montaña.</p>
<p>Mientras esperan al barquero, las almas de los muertos se trepan a la copa de un gran árbol que crece en el bosque cercano, y desde allí llaman al barquero. Sus voces semejan el lúgubre sonido del viento.</p>
<p>Pues bien, sucedió que hace un tiempo vivía por allí un chilote totalmente incrédulo. Él se negaba a creer que fuera cierto que un barquero acarreara las almas de los muertos.</p>
<p>Y así tuvo la idea de demostrar que la historia era falsa. Se envolvió en una mortaja y, desde lo alto de un árbol de aquel bosque, comenzó a llamar al barquero como si fuera el alma de un difunto.</p>
<p>Cuál no fue su asombro al ver que el barquero se apareció al instante. De inmediato, el barquero se dio cuenta de que el amortajado era un hombre vivo que había querido burlarse de él.</p>
<p>Alejándose de allí, hizo un gesto con sus manos. De sus dedos salió un chorro de líquido pestilente que cubrió totalmente al bromista.</p>
<p>El hombre bajó del árbol para lavarse en el lago, pero el mal olor persistía. El hedor era tan insoportable que todos se tapaban la nariz.</p>
<p>Al tercer día después de este suceso, el hombre murió. Su alma se reunió con las de otros difuntos; sin embargo, el barquero no le permitió subir a la balsa.</p>
<p>Y allí ha quedado para siempre, gimiendo sin esperanza y rogando en vano al barquero que lo traslade: este es el castigo que recibió por burlarse de la muerte.</p>`
        },
        preguntas: [
            {
                texto: "¿Cómo es el ambiente donde ocurre esta historia?",
                indicador: "Describir ambientes",
                opciones: [
                    { letra: "A", texto: "Una ciudad moderna con edificios", correcta: false },
                    { letra: "B", texto: "Un lago rodeado de bosque, oscuro y misterioso", correcta: true },
                    { letra: "C", texto: "Una playa soleada y alegre", correcta: false },
                    { letra: "D", texto: "Un desierto caluroso", correcta: false }
                ],
                explicacion: "La leyenda ocurre en el lago Cucao, rodeado de un bosque donde las voces suenan como el viento lúgubre. Es un ambiente oscuro y misterioso."
            },
            {
                texto: "¿Qué opinas de la actitud del hombre incrédulo?",
                indicador: "Opinar sobre actitudes de personajes",
                opciones: [
                    { letra: "A", texto: "Fue valiente al querer descubrir la verdad", correcta: false },
                    { letra: "B", texto: "Fue irrespetuoso al burlarse de las creencias", correcta: true },
                    { letra: "C", texto: "Fue inteligente al engañar al barquero", correcta: false },
                    { letra: "D", texto: "Fue amable con los demás", correcta: false }
                ],
                explicacion: "Aunque quería demostrar algo, se burló de las creencias de su pueblo y de la muerte, lo cual fue irrespetuoso."
            },
            {
                texto: "¿Cuál fue la consecuencia de burlarse del barquero?",
                indicador: "Determinar consecuencias",
                opciones: [
                    { letra: "A", texto: "El hombre se hizo famoso", correcta: false },
                    { letra: "B", texto: "El hombre quedó atrapado para siempre sin poder cruzar", correcta: true },
                    { letra: "C", texto: "El barquero se convirtió en su amigo", correcta: false },
                    { letra: "D", texto: "El hombre aprendió a navegar", correcta: false }
                ],
                explicacion: "Como castigo por burlarse, cuando el hombre murió, el barquero no lo dejó subir a la balsa y quedó atrapado para siempre."
            },
            {
                texto: "¿Qué enseñanza deja esta leyenda?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Que los lagos son peligrosos", correcta: false },
                    { letra: "B", texto: "Que hay que respetar las creencias y tradiciones", correcta: true },
                    { letra: "C", texto: "Que los barcos son importantes", correcta: false },
                    { letra: "D", texto: "Que los árboles son altos", correcta: false }
                ],
                explicacion: "La leyenda enseña que debemos respetar las creencias y tradiciones, y no burlarnos de ellas."
            }
        ]
    },

    "OA4_L17_piedracruz": {
        oa: "OA4", titulo: "Lágrimas de amor: la piedra cruz", leccion: 17, personaje: "Taylor Swift",
        proposito: "Leeremos una leyenda mapuche sobre el amor. Aprenderemos a identificar los sentimientos de los personajes y cómo el ambiente refleja la historia.",
        texto: {
            titulo: "Lágrimas de amor: la piedra cruz",
            autor: "Leyenda mapuche (Adaptación)",
            contenido: `<p>Se cuenta que un día un apuesto guerrero mapuche tomó prisionera a una joven española y la llevó a su tribu, al sur de Concepción.</p>
<p>Poco a poco, la joven aceptó su condición de cautiva y se familiarizó con las costumbres de la cultura mapuche.</p>
<p>Debido a la estrecha relación que tenía con su captor, fue naciendo entre ellos un amor real, profundo y sincero.</p>
<p>Los demás guerreros y pobladores de la tribu no veían con buenos ojos esta unión y se opusieron tenazmente a ella. Sin embargo, los enamorados siguieron juntos.</p>
<p>Hasta que un día el joven guerrero fue secuestrado por sus pares, quienes lo ocultaron en una caverna. Le dijeron a la joven española que su pareja había muerto en un lejano bosque.</p>
<p>Presa del dolor y la desesperación, la joven buscó durante días el cuerpo de su amado, llorando y rezando por él.</p>
<p>Milagrosamente, sus lágrimas se convirtieron en cruces de piedra, las gemas de los mapuche, las cuales quedaron desperdigadas por donde ella merodeó buscando a su amor.</p>
<p>Al ver este milagro de amor, los mapuche perdonaron a la cautiva y liberaron al guerrero, y consintieron que los enamorados vivieran felices y en paz.</p>`
        },
        preguntas: [
            {
                texto: "¿Por qué los guerreros mapuche se oponían a la relación?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Porque ella era de otro pueblo (española)", correcta: true },
                    { letra: "B", texto: "Porque ella era muy joven", correcta: false },
                    { letra: "C", texto: "Porque el guerrero era malo", correcta: false },
                    { letra: "D", texto: "Porque no había suficiente comida", correcta: false }
                ],
                explicacion: "Los mapuche se oponían porque ella era española, de un pueblo diferente al suyo."
            },
            {
                texto: "¿Cómo describirías los sentimientos de la joven cuando buscaba a su amor?",
                indicador: "Describir personajes",
                opciones: [
                    { letra: "A", texto: "Feliz y tranquila", correcta: false },
                    { letra: "B", texto: "Desesperada y llena de dolor", correcta: true },
                    { letra: "C", texto: "Enojada y vengativa", correcta: false },
                    { letra: "D", texto: "Aburrida y cansada", correcta: false }
                ],
                explicacion: "El texto dice que estaba 'presa del dolor y la desesperación' mientras buscaba llorando."
            },
            {
                texto: "¿Qué hecho mágico explica esta leyenda?",
                indicador: "Identificar problema-solución",
                opciones: [
                    { letra: "A", texto: "Por qué existen los mapuche", correcta: false },
                    { letra: "B", texto: "El origen de las piedras cruz (gemas)", correcta: true },
                    { letra: "C", texto: "Por qué hay bosques en el sur", correcta: false },
                    { letra: "D", texto: "Cómo se crearon las cavernas", correcta: false }
                ],
                explicacion: "La leyenda explica que las piedras cruz (gemas mapuche) nacieron de las lágrimas de la joven enamorada."
            },
            {
                texto: "¿Estás de acuerdo con la actitud de los guerreros al separar a los enamorados?",
                indicador: "Opinar sobre actitudes de personajes",
                opciones: [
                    { letra: "A", texto: "Sí, porque protegían a su pueblo", correcta: false },
                    { letra: "B", texto: "No, porque causaron dolor innecesario", correcta: true },
                    { letra: "C", texto: "Sí, porque ella era peligrosa", correcta: false },
                    { letra: "D", texto: "No importa lo que hicieron", correcta: false }
                ],
                explicacion: "Separar a los enamorados causó mucho dolor. Al final, el milagro les mostró que el amor era verdadero."
            }
        ]
    },

    // ===== OA5 ADICIONALES: METÁFORA Y COMPARACIÓN =====
    "OA5_L4_pajaros": {
        oa: "OA5", titulo: "Himno a los pájaros", leccion: 4, personaje: "Taylor Swift",
        proposito: "Leeremos un hermoso poema sobre los pájaros. Aprenderemos a identificar metáforas, que es cuando decimos que algo ES otra cosa para describirlo mejor.",
        texto: {
            titulo: "Himno a los pájaros",
            autor: "Alfonsina Storni",
            contenido: `<p style="text-align: center; font-style: italic;">
Dios te guarde, pajarillo,<br>
flor del bosque, plumas oro,<br>
nadie mate tus pichones,<br>
nadie toque tu tesoro.<br><br>

La tormenta no te asuste<br>
en las noches despiadadas,<br>
que el viento no te castigue,<br>
ni te maten las heladas.<br><br>

Que el cazador no te encuentre<br>
cuando te busca en la selva,<br>
la sombra por defenderte,<br>
en sus repliegues te envuelva.<br><br>

Vuela siempre por los aires,<br>
canta siempre entre las ramas,<br>
picotea en los jardines,<br>
cuelga el nido en las retamas.<br><br>

Dios te guarde, pajarillo,<br>
flor del bosque, plumas de oro,<br>
nadie mate tus pichones,<br>
nadie toque tu tesoro.
</p>`
        },
        preguntas: [
            {
                texto: "Cuando el poema dice que el pajarillo es 'flor del bosque', ¿qué recurso usa?",
                indicador: "Identificar metáfora",
                opciones: [
                    { letra: "A", texto: "Comparación (usa 'como')", correcta: false },
                    { letra: "B", texto: "Metáfora (dice que ES otra cosa)", correcta: true },
                    { letra: "C", texto: "Personificación (le da cualidades humanas)", correcta: false },
                    { letra: "D", texto: "Exageración", correcta: false }
                ],
                explicacion: "Es una metáfora porque dice que el pájaro ES una flor del bosque. No usa 'como', sino que directamente lo llama flor."
            },
            {
                texto: "¿Qué significa 'plumas de oro' en el poema?",
                indicador: "Explicar versos",
                opciones: [
                    { letra: "A", texto: "Que el pájaro tiene plumas de metal dorado", correcta: false },
                    { letra: "B", texto: "Que sus plumas son hermosas y valiosas como el oro", correcta: true },
                    { letra: "C", texto: "Que el pájaro es muy pesado", correcta: false },
                    { letra: "D", texto: "Que el pájaro vive en una mina", correcta: false }
                ],
                explicacion: "'Plumas de oro' es una metáfora que significa que las plumas son hermosas y valiosas, no que sean realmente de metal."
            },
            {
                texto: "¿Qué peligros menciona el poema para el pajarillo?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "La tormenta, el viento, las heladas y el cazador", correcta: true },
                    { letra: "B", texto: "Solo el cazador", correcta: false },
                    { letra: "C", texto: "El fuego y el agua", correcta: false },
                    { letra: "D", texto: "Otros pájaros más grandes", correcta: false }
                ],
                explicacion: "El poema menciona varios peligros: la tormenta, el viento, las heladas y el cazador."
            },
            {
                texto: "¿Qué sentimiento expresa la persona que habla en el poema?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Miedo hacia los pájaros", correcta: false },
                    { letra: "B", texto: "Amor y deseo de proteger al pajarillo", correcta: true },
                    { letra: "C", texto: "Enojo con la naturaleza", correcta: false },
                    { letra: "D", texto: "Tristeza por estar solo", correcta: false }
                ],
                explicacion: "La persona expresa amor y quiere proteger al pajarillo de todos los peligros. Le desea que nada malo le pase."
            }
        ]
    },

    "OA5_L19_rosa": {
        oa: "OA5", titulo: "Cultivo una rosa blanca", leccion: 19, personaje: "Taylor Swift",
        proposito: "Leeremos un poema famoso de José Martí. Aprenderemos sobre metáforas y qué significan los símbolos en la poesía.",
        texto: {
            titulo: "Cultivo una rosa blanca",
            autor: "José Martí",
            contenido: `<p style="text-align: center; font-style: italic;">
Cultivo una rosa blanca,<br>
en julio como en enero,<br>
para el amigo sincero<br>
que me da su mano franca.<br><br>

Y para el cruel que me arranca<br>
el corazón con que vivo,<br>
cardo ni ortiga cultivo:<br>
cultivo una rosa blanca.
</p>`
        },
        preguntas: [
            {
                texto: "¿Qué representa la 'rosa blanca' en este poema?",
                indicador: "Identificar metáfora",
                opciones: [
                    { letra: "A", texto: "Una flor del jardín", correcta: false },
                    { letra: "B", texto: "Amor, amistad y bondad hacia todos", correcta: true },
                    { letra: "C", texto: "El color blanco", correcta: false },
                    { letra: "D", texto: "El invierno", correcta: false }
                ],
                explicacion: "La rosa blanca es una metáfora del amor y la bondad que el poeta ofrece a todos, incluso a quienes le hacen daño."
            },
            {
                texto: "¿Qué representan el 'cardo' y la 'ortiga'?",
                indicador: "Explicar versos",
                opciones: [
                    { letra: "A", texto: "Plantas bonitas del jardín", correcta: false },
                    { letra: "B", texto: "Venganza, rencor o maldad", correcta: true },
                    { letra: "C", texto: "Amigos del poeta", correcta: false },
                    { letra: "D", texto: "Estaciones del año", correcta: false }
                ],
                explicacion: "El cardo y la ortiga son plantas con espinas que pinchan. Representan la venganza o el rencor, cosas que el poeta NO cultiva."
            },
            {
                texto: "Cuando dice 'en julio como en enero', ¿qué quiere decir?",
                indicador: "Explicar versos",
                opciones: [
                    { letra: "A", texto: "Que solo cultiva en esos meses", correcta: false },
                    { letra: "B", texto: "Que siempre, todo el año, da amor", correcta: true },
                    { letra: "C", texto: "Que le gustan esos meses", correcta: false },
                    { letra: "D", texto: "Que las rosas solo crecen en verano", correcta: false }
                ],
                explicacion: "Julio y enero son meses opuestos (verano e invierno). Significa que siempre, sin importar cuándo, el poeta ofrece amor."
            },
            {
                texto: "¿Qué enseñanza nos deja este poema?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Que hay que tener un jardín", correcta: false },
                    { letra: "B", texto: "Que debemos responder con bondad incluso a quien nos daña", correcta: true },
                    { letra: "C", texto: "Que las rosas blancas son las mejores", correcta: false },
                    { letra: "D", texto: "Que hay que vengarse de los enemigos", correcta: false }
                ],
                explicacion: "El poema enseña que debemos dar amor y bondad a todos, incluso al 'cruel' que nos hace daño. No cultivar venganza."
            }
        ]
    },

    // ===== OA6 ADICIONALES: INFOGRAFÍAS Y CAUSA-CONSECUENCIA =====
    "OA6_L19_abejas": {
        oa: "OA6", titulo: "¿Qué pasaría en un mundo sin abejas?", leccion: 19, personaje: "Taylor Swift",
        proposito: "Leeremos una infografía sobre las abejas. Aprenderemos a extraer información de gráficos y a entender relaciones de causa y consecuencia.",
        texto: {
            titulo: "¿Qué pasaría en un mundo sin abejas?",
            autor: "Publimetro (Adaptación)",
            contenido: `<p><strong>Importancia de las abejas:</strong></p>
<p>• Una sola colmena puede polinizar 250 millones de flores.</p>
<p>• Un tercio de las cosechas dependen de las abejas.</p>
<p>• La mayor parte de las plantas dependen de estos insectos.</p>

<p><strong>Datos sobre la abeja obrera:</strong></p>
<p>• La vida de una obrera dura entre 30 y 35 días.</p>
<p>• Una abeja vuela unos 800 km en su vida.</p>
<p>• Produce solo media cucharadita de miel en toda su vida.</p>
<p>• Vuela a 24 km por hora y puede recorrer hasta 40 km.</p>

<p><strong>Principales causas de la desaparición de las abejas:</strong></p>
<p>🔴 Sustancias químicas agrícolas</p>
<p>🔴 Sustancias químicas industriales</p>
<p>🔴 Plagas</p>
<p>🔴 Enfermedades</p>
<p>🔴 Introducción de especies exóticas</p>
<p>🔴 Calentamiento global</p>`
        },
        preguntas: [
            {
                texto: "Según la infografía, ¿cuántas flores puede polinizar una sola colmena?",
                indicador: "Extraer información de gráficos/tablas",
                opciones: [
                    { letra: "A", texto: "250 flores", correcta: false },
                    { letra: "B", texto: "250 millones de flores", correcta: true },
                    { letra: "C", texto: "25 millones de flores", correcta: false },
                    { letra: "D", texto: "2500 flores", correcta: false }
                ],
                explicacion: "La infografía dice claramente que una sola colmena puede polinizar 250 millones de flores."
            },
            {
                texto: "Si las abejas desaparecieran, ¿qué consecuencia tendría para los humanos?",
                indicador: "Establecer relaciones causa-consecuencia",
                opciones: [
                    { letra: "A", texto: "Tendríamos más miel", correcta: false },
                    { letra: "B", texto: "Perderíamos un tercio de las cosechas (alimentos)", correcta: true },
                    { letra: "C", texto: "Las flores serían más bonitas", correcta: false },
                    { letra: "D", texto: "No pasaría nada importante", correcta: false }
                ],
                explicacion: "Si las abejas desaparecen, perderíamos un tercio de las cosechas porque las abejas las polinizan."
            },
            {
                texto: "¿Cuál es el propósito de esta infografía?",
                indicador: "Identificar propósito del texto",
                opciones: [
                    { letra: "A", texto: "Vender miel", correcta: false },
                    { letra: "B", texto: "Informar sobre la importancia de las abejas y los peligros que enfrentan", correcta: true },
                    { letra: "C", texto: "Enseñar a criar abejas", correcta: false },
                    { letra: "D", texto: "Contar un cuento sobre abejas", correcta: false }
                ],
                explicacion: "La infografía busca informar sobre por qué las abejas son importantes y qué está causando su desaparición."
            },
            {
                texto: "¿Qué relación hay entre 'sustancias químicas agrícolas' y la desaparición de abejas?",
                indicador: "Establecer relaciones causa-consecuencia",
                opciones: [
                    { letra: "A", texto: "Las químicas ayudan a las abejas a vivir más", correcta: false },
                    { letra: "B", texto: "Las químicas son una CAUSA de que las abejas desaparezcan", correcta: true },
                    { letra: "C", texto: "Las abejas producen sustancias químicas", correcta: false },
                    { letra: "D", texto: "No tienen ninguna relación", correcta: false }
                ],
                explicacion: "Las sustancias químicas agrícolas son una de las CAUSAS que provocan la CONSECUENCIA de que las abejas desaparezcan."
            }
        ]
    },

    "OA6_L19_clima": {
        oa: "OA6", titulo: "Efectos del cambio climático", leccion: 19, personaje: "Taylor Swift",
        proposito: "Leeremos una infografía sobre el cambio climático. Practicaremos identificar causas y consecuencias en un texto informativo.",
        texto: {
            titulo: "Los principales efectos del cambio climático",
            autor: "Sostenibilidad para todos (Adaptación)",
            contenido: `<p><strong>El cambio climático provoca muchos efectos en cadena:</strong></p>

<p>📌 <strong>En las montañas y polos:</strong></p>
<p>• Derretimiento de nieve → Derretimiento de glaciares</p>

<p>📌 <strong>En los bosques:</strong></p>
<p>• Incendios forestales</p>

<p>📌 <strong>En ríos y lagos:</strong></p>
<p>• Sequías → Desbordamiento de ríos y lagos</p>

<p>📌 <strong>En el mar:</strong></p>
<p>• Subida del nivel del mar</p>

<p>📌 <strong>En los seres vivos:</strong></p>
<p>• Muerte de flora y fauna en ecosistemas terrestres y marinos</p>
<p>• Desplazamiento de la fauna (animales deben mudarse)</p>

<p>📌 <strong>En las personas:</strong></p>
<p>• Fenómenos extremos (tormentas, huracanes)</p>
<p>• Refugiados climáticos (personas que deben abandonar sus hogares)</p>
<p>• Enfermedades y muertes</p>
<p>• Afectación y destrucción de cosechas y producción de alimentos</p>`
        },
        preguntas: [
            {
                texto: "Según la infografía, ¿qué consecuencia tiene el derretimiento de glaciares?",
                indicador: "Establecer relaciones causa-consecuencia",
                opciones: [
                    { letra: "A", texto: "Hace más frío en las montañas", correcta: false },
                    { letra: "B", texto: "Sube el nivel del mar", correcta: true },
                    { letra: "C", texto: "Hay más nieve", correcta: false },
                    { letra: "D", texto: "Los animales están más felices", correcta: false }
                ],
                explicacion: "Cuando los glaciares se derriten, el agua va al mar y hace que suba su nivel."
            },
            {
                texto: "¿Qué son los 'refugiados climáticos'?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Personas que estudian el clima", correcta: false },
                    { letra: "B", texto: "Personas que deben abandonar sus hogares por el cambio climático", correcta: true },
                    { letra: "C", texto: "Animales que viven en refugios", correcta: false },
                    { letra: "D", texto: "Científicos que trabajan en el polo", correcta: false }
                ],
                explicacion: "Los refugiados climáticos son personas que deben dejar sus hogares porque el cambio climático los afecta (inundaciones, sequías, etc.)."
            },
            {
                texto: "¿Qué significa 'desplazamiento de la fauna'?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Los animales mueren", correcta: false },
                    { letra: "B", texto: "Los animales deben mudarse a otros lugares", correcta: true },
                    { letra: "C", texto: "Los animales crecen más", correcta: false },
                    { letra: "D", texto: "Los animales se multiplican", correcta: false }
                ],
                explicacion: "Desplazamiento significa que los animales deben moverse a otros lugares porque su hábitat ya no es habitable."
            },
            {
                texto: "¿Cuál es el propósito principal de esta infografía?",
                indicador: "Identificar propósito del texto",
                opciones: [
                    { letra: "A", texto: "Asustar a las personas", correcta: false },
                    { letra: "B", texto: "Informar sobre los efectos del cambio climático", correcta: true },
                    { letra: "C", texto: "Vender productos ecológicos", correcta: false },
                    { letra: "D", texto: "Contar una historia de animales", correcta: false }
                ],
                explicacion: "El propósito es informar a las personas sobre las diferentes consecuencias que tiene el cambio climático en el planeta."
            }
        ]
    },

    "OA6_L18_receta": {
        oa: "OA6", titulo: "Receta: Mermelada de Calafate", leccion: 18, personaje: "Taylor Swift",
        proposito: "Leeremos una receta de cocina. Aprenderemos que las recetas son textos instructivos que nos dicen paso a paso cómo hacer algo.",
        texto: {
            titulo: "Receta: Mermelada de Calafate",
            autor: "Receta tradicional chilena",
            contenido: `<p><strong>Ingredientes:</strong></p>
<p>• 1 kg de calafates</p>
<p>• 1 litro de agua</p>
<p>• 1½ kg de azúcar</p>

<p><strong>Preparación:</strong></p>
<p>1. Lavar muy bien los calafates.</p>
<p>2. Cocinar en una olla con el agua y hervir por una hora.</p>
<p>3. Colar cuando las frutas estén blandas.</p>
<p>4. Moler con un tenedor hasta que quede como una pasta.</p>
<p>5. Agregar el azúcar y hervir hasta que espese.</p>

<p><strong>📌 Dato:</strong> El calafate es una fruta típica del sur de Chile. Hay una leyenda que dice: "Quien come calafate, volverá a la Patagonia".</p>`
        },
        preguntas: [
            {
                texto: "¿Cuál es el propósito de este texto?",
                indicador: "Identificar propósito del texto",
                opciones: [
                    { letra: "A", texto: "Contar la historia del calafate", correcta: false },
                    { letra: "B", texto: "Dar instrucciones paso a paso para hacer mermelada", correcta: true },
                    { letra: "C", texto: "Vender calafates", correcta: false },
                    { letra: "D", texto: "Describir el sur de Chile", correcta: false }
                ],
                explicacion: "Una receta es un texto instructivo cuyo propósito es indicar los pasos para preparar una comida."
            },
            {
                texto: "¿Qué se debe hacer ANTES de cocinar los calafates?",
                indicador: "Extraer información explícita",
                opciones: [
                    { letra: "A", texto: "Agregar azúcar", correcta: false },
                    { letra: "B", texto: "Lavarlos muy bien", correcta: true },
                    { letra: "C", texto: "Molerlos con tenedor", correcta: false },
                    { letra: "D", texto: "Colarlos", correcta: false }
                ],
                explicacion: "El paso 1 dice que hay que lavar muy bien los calafates antes de cocinarlos."
            },
            {
                texto: "¿Cuánta azúcar se necesita para esta receta?",
                indicador: "Extraer información de gráficos/tablas",
                opciones: [
                    { letra: "A", texto: "1 kg", correcta: false },
                    { letra: "B", texto: "1½ kg (un kilo y medio)", correcta: true },
                    { letra: "C", texto: "1 litro", correcta: false },
                    { letra: "D", texto: "Medio kilo", correcta: false }
                ],
                explicacion: "En la lista de ingredientes dice que se necesita 1½ kg de azúcar."
            },
            {
                texto: "¿Por qué los pasos están numerados del 1 al 5?",
                indicador: "Extraer información implícita",
                opciones: [
                    { letra: "A", texto: "Porque hay 5 ingredientes", correcta: false },
                    { letra: "B", texto: "Porque hay que seguirlos en ese orden", correcta: true },
                    { letra: "C", texto: "Porque es más bonito", correcta: false },
                    { letra: "D", texto: "Porque son 5 personas", correcta: false }
                ],
                explicacion: "Los pasos están numerados porque hay que seguirlos en orden. No puedes agregar azúcar (paso 5) antes de lavar (paso 1)."
            }
        ]
    },

    // ===== OA17: ESCRITURA (formato especial) =====
    "OA17_carta": {
        oa: "OA17", titulo: "Escribir una carta", leccion: 0, personaje: "Taylor Swift",
        tipo: "escritura",
        proposito: "Hoy vas a escribir una carta. Aprenderás a organizar tus ideas en párrafos y a usar conectores como 'primero', 'además' y 'finalmente'.",
        instruccion: "Escribe una carta a tu mejor amigo o amiga invitándolo/a a pasar un día juntos. Cuéntale qué van a hacer.",
        plantilla: {
            inicio: "Querido/a ",
            campos: [
                { id: "destinatario", placeholder: "nombre de tu amigo/a", lineas: 1 },
                { id: "parrafo1", placeholder: "Te escribo para invitarte a... (cuenta el plan)", lineas: 3 },
                { id: "parrafo2", placeholder: "Además, podríamos... (agrega más ideas)", lineas: 3 },
                { id: "parrafo3", placeholder: "Finalmente, quiero decirte que... (cierra la carta)", lineas: 2 }
            ],
            cierre: "Un abrazo,\nMatilda"
        },
        criterios: {
            minPalabras: 30,
            minParrafos: 3,
            conectores: ["primero", "después", "luego", "además", "también", "finalmente", "por último", "porque", "ya que", "por eso"]
        }
    },

    "OA17_invitacion": {
        oa: "OA17", titulo: "Escribir una invitación", leccion: 0, personaje: "Taylor Swift",
        tipo: "escritura",
        proposito: "Vas a escribir una invitación para un evento especial. Practicarás dar información clara y ordenada.",
        instruccion: "Escribe una invitación para tu cumpleaños. Incluye: qué se celebra, cuándo, dónde y qué van a hacer.",
        plantilla: {
            inicio: "¡Estás invitado/a!",
            campos: [
                { id: "evento", placeholder: "¿Qué celebramos? (ejemplo: mi cumpleaños número...)", lineas: 2 },
                { id: "cuando", placeholder: "¿Cuándo es? (día, fecha y hora)", lineas: 2 },
                { id: "donde", placeholder: "¿Dónde es? (lugar y dirección)", lineas: 2 },
                { id: "actividades", placeholder: "¿Qué vamos a hacer? (actividades, comida, etc.)", lineas: 3 }
            ],
            cierre: "¡Te espero!\nMatilda"
        },
        criterios: {
            minPalabras: 25,
            minParrafos: 4,
            conectores: ["primero", "después", "luego", "además", "también", "finalmente"]
        }
    },

    "OA17_opinion": {
        oa: "OA17", titulo: "Escribir mi opinión", leccion: 0, personaje: "Taylor Swift",
        tipo: "escritura",
        proposito: "Hoy escribirás tu opinión sobre un tema. Aprenderás a dar razones que apoyen lo que piensas.",
        instruccion: "Escribe tu opinión: ¿Cuál es tu estación del año favorita y por qué?",
        plantilla: {
            inicio: "Mi estación favorita",
            campos: [
                { id: "opinion", placeholder: "Mi estación favorita es... porque...", lineas: 2 },
                { id: "razon1", placeholder: "Una razón es que... (explica)", lineas: 3 },
                { id: "razon2", placeholder: "Además, me gusta porque... (otra razón)", lineas: 3 },
                { id: "conclusion", placeholder: "Por eso, creo que... (concluye)", lineas: 2 }
            ],
            cierre: ""
        },
        criterios: {
            minPalabras: 35,
            minParrafos: 4,
            conectores: ["porque", "ya que", "por eso", "además", "también", "primero", "finalmente", "creo que", "pienso que", "en mi opinión"]
        }
    }
};
