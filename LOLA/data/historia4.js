// =============================================
// CLASES DE HISTORIA, GEOGRAFÍA Y CS. SOCIALES 4° BÁSICO
// Alineado con temario MINEDUC exámenes libres
// =============================================

const CLASES_HISTORIA = {
    // =========================================
    // OA4: CIVILIZACIONES AMERICANAS
    // =========================================
    "his_oa4_c1": {
        oa: "OA4",
        titulo: "Los Mayas: ciudades en la selva",
        tipo: "contenido",
        proposito: "Hoy conoceremos a los mayas, una civilización increíble que construyó grandes ciudades en medio de la selva.",
        contenido: `
            <h3>🏛️ Los Mayas: matemáticos y astrónomos</h3>
            
            <p>Imagina construir ciudades enormes en medio de una selva tropical, sin máquinas ni herramientas de metal. ¡Eso hicieron los mayas!</p>
            
            <div style="background:linear-gradient(135deg, rgba(76,175,80,0.2), rgba(139,195,74,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📍 ¿Dónde vivieron?</h4>
                <p>Los mayas habitaron <strong>Mesoamérica</strong>: el sur de México, Guatemala, Belice, Honduras y El Salvador.</p>
                <p>Su territorio tenía selvas tropicales, montañas y costas.</p>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>👑 Organización Política</h4>
                <p>Los mayas NO tenían un solo rey para todos. Se organizaban en <strong>ciudades-Estado independientes</strong>, como Tikal, Palenque y Chichén Itzá.</p>
                <p>Cada ciudad tenía su propio gobernante llamado <strong>Halach Uinic</strong> ("hombre verdadero"), considerado casi un dios.</p>
            </div>
            
            <div style="background:rgba(255,193,7,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌽 Economía</h4>
                <p>Su alimento principal era el <strong>maíz</strong>. Usaban la técnica de <strong>tala y roza</strong>: cortaban árboles, los quemaban y usaban las cenizas como abono.</p>
                <p>También comerciaban cacao, plumas de quetzal, jade y obsidiana.</p>
            </div>
            
            <div style="background:rgba(156,39,176,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🔢 Grandes inventos</h4>
                <ul style="margin:10px 0;">
                    <li><strong>El número cero:</strong> ¡Lo inventaron antes que muchas otras civilizaciones!</li>
                    <li><strong>Calendario muy preciso:</strong> Sabían exactamente cuándo sembrar</li>
                    <li><strong>Escritura con glifos:</strong> Símbolos que representaban palabras e ideas</li>
                    <li><strong>Pirámides escalonadas:</strong> Templos impresionantes para sus dioses</li>
                </ul>
            </div>
            
            <p><strong>Religión:</strong> Eran <strong>politeístas</strong> (creían en muchos dioses). Sus dioses representaban fuerzas de la naturaleza: Chaac (lluvia), Itzamná (cielo), Ah Kin (sol).</p>
        `,
        preguntas: [
            {
                texto: "¿Cómo se organizaban políticamente los mayas?",
                opciones: [
                    "En un gran imperio con un solo emperador",
                    "En ciudades-Estado independientes",
                    "En pequeñas tribus nómadas",
                    "En colonias controladas por España"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los mayas se organizaban en ciudades-Estado independientes, cada una con su propio gobernante llamado Halach Uinic."
            },
            {
                texto: "¿Cuál era el alimento principal de los mayas?",
                opciones: [
                    "El trigo",
                    "La papa",
                    "El maíz",
                    "El arroz"
                ],
                correcta: 2,
                retroalimentacion: "¡Correcto! El maíz era tan importante para los mayas que lo consideraban sagrado. Lo cultivaban usando la técnica de tala y roza."
            },
            {
                texto: "¿Qué gran invento matemático se atribuye a los mayas?",
                opciones: [
                    "La calculadora",
                    "El número cero",
                    "Las fracciones",
                    "La multiplicación"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los mayas inventaron el concepto del número cero, algo muy avanzado para su época. Esto les permitió hacer cálculos complejos."
            }
        ]
    },

    "his_oa4_c2": {
        oa: "OA4",
        titulo: "Los Aztecas: el imperio del águila",
        tipo: "contenido",
        proposito: "Hoy conoceremos a los aztecas, quienes construyeron un poderoso imperio y una ciudad sobre un lago.",
        contenido: `
            <h3>🦅 Los Aztecas: guerreros y constructores</h3>
            
            <p>Los aztecas crearon el imperio más grande de Mesoamérica. Su capital, <strong>Tenochtitlán</strong>, fue construida sobre islas en un lago. ¡Hoy es Ciudad de México!</p>
            
            <div style="background:linear-gradient(135deg, rgba(244,67,54,0.2), rgba(255,87,34,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📍 ¿Dónde vivieron?</h4>
                <p>En el centro y sur de México actual. Su ciudad principal, <strong>Tenochtitlán</strong>, estaba en medio del lago Texcoco.</p>
                <p>La ciudad tenía calzadas (caminos sobre el agua) que la conectaban con tierra firme.</p>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>👑 Organización Política: Un Imperio</h4>
                <p>A diferencia de los mayas, los aztecas SÍ formaron un <strong>imperio</strong> con un gobernante supremo.</p>
                <p>El <strong>Tlatoani</strong> ("el que habla") era el emperador. Tenía poder absoluto: era jefe del ejército, supremo sacerdote y juez.</p>
                <p>Conquistaban otros pueblos y les cobraban <strong>tributos</strong> (impuestos en forma de productos, oro o esclavos).</p>
            </div>
            
            <div style="background:rgba(33,150,243,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌿 Las Chinampas: jardines flotantes</h4>
                <p>Como Tenochtitlán estaba en un lago, inventaron las <strong>chinampas</strong>: islas artificiales para cultivar.</p>
                <p>Ponían troncos y tierra en el lago, creando "jardines flotantes" muy fértiles donde cultivaban maíz, frijoles, calabazas y flores.</p>
            </div>
            
            <div style="background:rgba(255,193,7,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>⚔️ Sociedad jerárquica</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Tlatoani</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Emperador con poder absoluto</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Nobleza</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Sacerdotes, guerreros, funcionarios</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Comerciantes</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Pochtecas, muy importantes</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Campesinos</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">La mayoría de la población</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Esclavos</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Prisioneros de guerra</td>
                    </tr>
                </table>
            </div>
            
            <p><strong>Religión:</strong> También eran <strong>politeístas</strong>. Su dios principal era <strong>Huitzilopochtli</strong> (dios del sol y la guerra). Realizaban sacrificios humanos para alimentar a sus dioses.</p>
        `,
        preguntas: [
            {
                texto: "¿Cómo se llamaba la capital del Imperio Azteca?",
                opciones: [
                    "Machu Picchu",
                    "Tenochtitlán",
                    "Tikal",
                    "Cusco"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Tenochtitlán fue la capital azteca, construida sobre islas en el lago Texcoco. Hoy es Ciudad de México."
            },
            {
                texto: "¿Qué eran las chinampas?",
                opciones: [
                    "Armas de guerra",
                    "Templos religiosos",
                    "Islas artificiales para cultivar",
                    "Vestimentas de los sacerdotes"
                ],
                correcta: 2,
                retroalimentacion: "¡Exacto! Las chinampas eran islas artificiales o 'jardines flotantes' que los aztecas creaban en el lago para cultivar alimentos."
            },
            {
                texto: "¿Cuál es la principal diferencia entre la organización política maya y azteca?",
                opciones: [
                    "Los mayas tenían un imperio y los aztecas ciudades-Estado",
                    "Los aztecas formaron un imperio y los mayas tenían ciudades-Estado independientes",
                    "Ambos tenían exactamente la misma organización",
                    "Ninguno tenía gobernantes"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los aztecas formaron un gran imperio con un Tlatoani, mientras que los mayas se organizaron en ciudades-Estado independientes, cada una con su propio Halach Uinic."
            }
        ]
    },

    "his_oa4_c3": {
        oa: "OA4",
        titulo: "Los Incas: el imperio de los Andes",
        tipo: "contenido",
        proposito: "Hoy conoceremos a los incas, quienes crearon el imperio más grande de América del Sur, desde Colombia hasta Chile.",
        contenido: `
            <h3>🏔️ Los Incas: hijos del Sol</h3>
            
            <p>Los incas crearon el imperio más extenso de toda América. Se llamaba <strong>Tahuantinsuyo</strong> ("las cuatro regiones") y se extendía por la cordillera de los Andes. ¡Llegaba hasta el norte de Chile!</p>
            
            <div style="background:linear-gradient(135deg, rgba(255,193,7,0.2), rgba(255,152,0,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📍 ¿Dónde vivieron?</h4>
                <p>En los <strong>Andes Centrales</strong>: Perú, Ecuador, Bolivia, y partes de Colombia, Argentina y Chile.</p>
                <p>Su capital era <strong>Cusco</strong>, que en quechua significa "ombligo del mundo".</p>
                <p>Construyeron <strong>Machu Picchu</strong>, la famosa ciudad en las montañas.</p>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>👑 Organización Política</h4>
                <p>El <strong>Sapa Inca</strong> ("único Inca") era el emperador. Era considerado hijo del Sol y tenía poder absoluto.</p>
                <p>El imperio se dividía en 4 regiones o "suyos", cada una gobernada por un jefe.</p>
                <p>Tenían un sistema de caminos increíble: el <strong>Camino del Inca</strong> (Qhapaq Ñan), con más de 30.000 km.</p>
            </div>
            
            <div style="background:rgba(76,175,80,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌾 Los Andenes: terrazas de cultivo</h4>
                <p>Como vivían en montañas, inventaron los <strong>andenes</strong>: escalones en las laderas para cultivar.</p>
                <p>Cultivaban papa (¡más de 3.000 variedades!), maíz, quinoa y otros productos.</p>
                <p>Usaban el <strong>control vertical de pisos ecológicos</strong>: cultivaban distintos productos a diferentes alturas.</p>
            </div>
            
            <div style="background:rgba(156,39,176,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🪢 Inventos y características</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Quipus:</strong> Cuerdas con nudos para contar y registrar información (no tenían escritura)</li>
                    <li><strong>Lengua quechua:</strong> Todavía se habla en Perú, Bolivia y Ecuador</li>
                    <li><strong>Mita:</strong> Sistema de trabajo obligatorio para el Estado</li>
                    <li><strong>Arquitectura antisísmica:</strong> Sus construcciones resistían terremotos</li>
                </ul>
            </div>
            
            <p><strong>Religión:</strong> También <strong>politeístas</strong>. Su dios principal era <strong>Inti</strong> (el Sol). El Sapa Inca era considerado hijo del Sol. Celebraban el <strong>Inti Raymi</strong> (fiesta del Sol) que todavía se celebra en Perú.</p>
        `,
        preguntas: [
            {
                texto: "¿Cómo se llamaba el emperador de los incas?",
                opciones: [
                    "Tlatoani",
                    "Halach Uinic",
                    "Sapa Inca",
                    "Cacique"
                ],
                correcta: 2,
                retroalimentacion: "¡Correcto! El Sapa Inca ('único Inca') era el emperador del Tahuantinsuyo. Era considerado hijo del Sol y tenía poder absoluto."
            },
            {
                texto: "¿Qué eran los andenes?",
                opciones: [
                    "Caminos para caminar",
                    "Terrazas en las laderas para cultivar",
                    "Templos religiosos",
                    "Sistemas de riego"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los andenes eran terrazas escalonadas construidas en las laderas de las montañas para poder cultivar en terrenos inclinados."
            },
            {
                texto: "¿Qué sistema usaban los incas para registrar información sin escritura?",
                opciones: [
                    "Glifos",
                    "Jeroglíficos",
                    "Quipus (cuerdas con nudos)",
                    "Pinturas rupestres"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! Los quipus eran cuerdas con nudos de diferentes colores y tamaños que usaban para contar y registrar información."
            }
        ]
    },

    "his_oa4_c4": {
        oa: "OA4",
        titulo: "Comparando civilizaciones americanas",
        tipo: "contenido",
        proposito: "Hoy compararemos las similitudes y diferencias entre mayas, aztecas e incas para entender mejor estas grandes civilizaciones.",
        contenido: `
            <h3>🔍 ¿En qué se parecían y diferenciaban?</h3>
            
            <p>Las tres grandes civilizaciones americanas tenían mucho en común, pero también diferencias importantes. ¡Veamos!</p>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>✅ Lo que tenían EN COMÚN</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Religión politeísta:</strong> Creían en muchos dioses relacionados con la naturaleza</li>
                    <li><strong>Sociedad jerárquica:</strong> Gobernantes arriba, campesinos y esclavos abajo</li>
                    <li><strong>Agricultura:</strong> Base de su economía, especialmente el maíz</li>
                    <li><strong>Grandes construcciones:</strong> Pirámides, templos, ciudades impresionantes</li>
                    <li><strong>Conocimientos avanzados:</strong> Astronomía, matemáticas, medicina</li>
                    <li><strong>Sacrificios:</strong> Ofrendas a los dioses, incluyendo sacrificios humanos</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📊 Tabla comparativa</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px; font-size:0.9rem;">
                    <tr style="background:rgba(255,255,255,0.15);">
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2); text-align:left;">Aspecto</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Mayas</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Aztecas</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Incas</th>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Ubicación</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Mesoamérica (selva)</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Centro de México</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Andes (montañas)</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Organización</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Ciudades-Estado</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Imperio</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Imperio</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Gobernante</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Halach Uinic</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Tlatoani</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Sapa Inca</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Técnica agrícola</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Tala y roza</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Chinampas</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Andenes</td>
                    </tr>
                    <tr>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Escritura</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Sí (glifos)</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Sí (glifos)</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">No (usaban quipus)</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);"><strong>Dios principal</strong></td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Itzamná</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Huitzilopochtli</td>
                        <td style="padding:8px; border:1px solid rgba(255,255,255,0.2);">Inti (Sol)</td>
                    </tr>
                </table>
            </div>
            
            <div style="background:rgba(76,175,80,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌎 Adaptación al medio ambiente</h4>
                <p>Cada civilización se adaptó a su entorno de forma diferente:</p>
                <ul style="margin:10px 0;">
                    <li><strong>Mayas en la selva:</strong> Tala y roza para abrir espacios de cultivo</li>
                    <li><strong>Aztecas en el lago:</strong> Chinampas (islas artificiales) para cultivar</li>
                    <li><strong>Incas en la montaña:</strong> Andenes (terrazas) para cultivar en pendientes</li>
                </ul>
            </div>
        `,
        preguntas: [
            {
                texto: "¿Qué característica compartían las tres civilizaciones americanas?",
                opciones: [
                    "Todas usaban el mismo idioma",
                    "Todas tenían religión politeísta y sociedad jerárquica",
                    "Todas vivían en la selva",
                    "Todas usaban escritura con glifos"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Las tres civilizaciones compartían la religión politeísta (muchos dioses) y una sociedad jerárquica con gobernantes poderosos arriba y campesinos abajo."
            },
            {
                texto: "¿Cuál civilización NO tenía escritura y usaba quipus?",
                opciones: [
                    "Los mayas",
                    "Los aztecas",
                    "Los incas",
                    "Todas tenían escritura"
                ],
                correcta: 2,
                retroalimentacion: "¡Exacto! Los incas no desarrollaron un sistema de escritura. En su lugar, usaban quipus (cuerdas con nudos) para registrar información numérica."
            },
            {
                texto: "¿Qué civilización se organizaba en ciudades-Estado independientes en vez de un imperio?",
                opciones: [
                    "Los aztecas",
                    "Los incas",
                    "Los mayas",
                    "Todas formaron imperios"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! Los mayas se organizaban en ciudades-Estado independientes, cada una con su propio gobernante. En cambio, aztecas e incas formaron grandes imperios."
            }
        ]
    },

    // =========================================
    // OA8: PAISAJES DE AMÉRICA
    // =========================================
    "his_oa8_c1": {
        oa: "OA8",
        titulo: "Los paisajes de América",
        tipo: "contenido",
        proposito: "Hoy haremos un viaje por América para conocer sus diferentes paisajes: desiertos, selvas, montañas y más.",
        contenido: `
            <h3>🌎 América: un continente de muchos paisajes</h3>
            
            <p>América es el segundo continente más grande del mundo. Se extiende desde el Ártico helado en el norte hasta la Patagonia en el sur. ¡Por eso tiene tantos paisajes diferentes!</p>
            
            <div style="background:linear-gradient(135deg, rgba(33,150,243,0.2), rgba(3,169,244,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🗺️ Las tres Américas</h4>
                <ul style="margin:10px 0;">
                    <li><strong>América del Norte:</strong> Canadá, Estados Unidos, México</li>
                    <li><strong>América Central y el Caribe:</strong> Guatemala, Costa Rica, Cuba, etc.</li>
                    <li><strong>América del Sur:</strong> Brasil, Argentina, Chile, Perú, etc.</li>
                </ul>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🏜️ Tipos de paisajes en América</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>🏜️ Desierto</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Atacama (Chile), Sonora (México)</td>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>🌴 Selva tropical</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Amazonas (Brasil, Perú, Colombia)</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>🏔️ Montañas</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Cordillera de los Andes, Montañas Rocosas</td>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>🌾 Praderas</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Pampas (Argentina), Grandes Llanuras (EE.UU.)</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>❄️ Polar/Frío</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Alaska, Patagonia, Tierra del Fuego</td>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>🏖️ Costero</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Caribe, costa de Brasil, costa de Chile</td>
                    </tr>
                </table>
            </div>
            
            <div style="background:rgba(76,175,80,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌡️ ¿Por qué tantos climas diferentes?</h4>
                <p>América atraviesa casi todos los climas del mundo porque:</p>
                <ul style="margin:10px 0;">
                    <li>Se extiende desde cerca del Polo Norte hasta cerca del Polo Sur</li>
                    <li>Tiene montañas muy altas (los Andes, las Rocosas)</li>
                    <li>Tiene costas en el océano Pacífico y el Atlántico</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,193,7,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌊 Grandes ríos de América</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Amazonas:</strong> El más caudaloso del mundo (Brasil, Perú)</li>
                    <li><strong>Mississippi:</strong> El más largo de América del Norte</li>
                    <li><strong>Orinoco:</strong> En Venezuela y Colombia</li>
                    <li><strong>Paraná:</strong> En Argentina, Paraguay y Brasil</li>
                </ul>
            </div>
        `,
        preguntas: [
            {
                texto: "¿En qué tres grandes regiones se divide América?",
                opciones: [
                    "Norte, Este y Oeste",
                    "Norte, Centro-Caribe y Sur",
                    "Pacífico, Atlántico y Central",
                    "Alta, Media y Baja"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! América se divide en América del Norte, América Central y el Caribe, y América del Sur."
            },
            {
                texto: "¿Cuál es el río más caudaloso del mundo y está en América?",
                opciones: [
                    "Mississippi",
                    "Orinoco",
                    "Amazonas",
                    "Paraná"
                ],
                correcta: 2,
                retroalimentacion: "¡Exacto! El río Amazonas es el más caudaloso del mundo. Atraviesa la selva amazónica en Brasil, Perú y otros países."
            },
            {
                texto: "¿Qué tipo de paisaje encontramos en el desierto de Atacama?",
                opciones: [
                    "Selva tropical",
                    "Pradera",
                    "Desierto",
                    "Bosque templado"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! El desierto de Atacama en Chile es uno de los desiertos más secos del mundo. Es un paisaje desértico."
            }
        ]
    },

    // =========================================
    // OA9: RECURSOS NATURALES DE AMÉRICA
    // =========================================
    "his_oa9_c1": {
        oa: "OA9",
        titulo: "Recursos naturales de América",
        tipo: "contenido",
        proposito: "Hoy aprenderemos sobre los recursos naturales de América y por qué es importante cuidarlos.",
        contenido: `
            <h3>🌿 Los tesoros naturales de América</h3>
            
            <p>América es un continente muy rico en <strong>recursos naturales</strong>: elementos de la naturaleza que los seres humanos utilizamos para vivir y producir cosas.</p>
            
            <div style="background:linear-gradient(135deg, rgba(76,175,80,0.2), rgba(139,195,74,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🔄 Tipos de recursos naturales</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <tr style="background:rgba(255,255,255,0.15);">
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Renovables</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">No renovables</th>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Se pueden regenerar</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Se agotan y no vuelven</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Bosques, agua, peces, viento, sol</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Petróleo, gas, minerales, carbón</td>
                    </tr>
                </table>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>⛏️ Recursos minerales</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Cobre:</strong> Chile es el mayor productor del mundo 🇨🇱</li>
                    <li><strong>Petróleo:</strong> Venezuela, México, Estados Unidos, Brasil</li>
                    <li><strong>Oro y plata:</strong> Perú, México, Brasil</li>
                    <li><strong>Litio:</strong> Chile, Argentina, Bolivia (el "triángulo del litio")</li>
                </ul>
            </div>
            
            <div style="background:rgba(139,195,74,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌾 Recursos agrícolas y ganaderos</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Cereales:</strong> Trigo y maíz en Argentina, Estados Unidos, Canadá</li>
                    <li><strong>Café:</strong> Brasil, Colombia, Centroamérica</li>
                    <li><strong>Frutas:</strong> Chile exporta uvas, manzanas, arándanos</li>
                    <li><strong>Ganadería:</strong> Argentina, Brasil, Uruguay (vacas), México (cerdos)</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🐟 Recursos del mar</h4>
                <ul style="margin:10px 0;">
                    <li><strong>Pesca:</strong> Perú y Chile son grandes productores de pescado</li>
                    <li><strong>Mariscos:</strong> Langostas del Caribe, salmón de Chile</li>
                    <li><strong>Algas:</strong> Chile es productor de algas para alimentos y cosméticos</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,152,0,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌱 Desarrollo sostenible</h4>
                <p>Es importante usar los recursos de forma <strong>sostenible</strong>: satisfacer nuestras necesidades sin agotar los recursos para las generaciones futuras.</p>
                <p><strong>¿Cómo cuidar los recursos?</strong></p>
                <ul style="margin:10px 0;">
                    <li>Reciclar y reutilizar materiales</li>
                    <li>No desperdiciar agua ni energía</li>
                    <li>Proteger bosques y océanos</li>
                    <li>Usar energías renovables (solar, eólica)</li>
                </ul>
            </div>
        `,
        preguntas: [
            {
                texto: "¿Cuál es la diferencia entre recursos renovables y no renovables?",
                opciones: [
                    "Los renovables cuestan más dinero",
                    "Los renovables se pueden regenerar, los no renovables se agotan",
                    "Los no renovables son mejores",
                    "No hay diferencia"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Los recursos renovables (como el agua, los bosques) se pueden regenerar. Los no renovables (como el petróleo, los minerales) se agotan y no vuelven."
            },
            {
                texto: "¿De qué recurso mineral es Chile el mayor productor del mundo?",
                opciones: [
                    "Petróleo",
                    "Oro",
                    "Cobre",
                    "Carbón"
                ],
                correcta: 2,
                retroalimentacion: "¡Exacto! Chile es el mayor productor de cobre del mundo. El cobre se usa en cables eléctricos, monedas y muchos otros productos."
            },
            {
                texto: "¿Qué significa 'desarrollo sostenible'?",
                opciones: [
                    "Usar todos los recursos lo más rápido posible",
                    "No usar ningún recurso natural",
                    "Usar los recursos sin agotarlos para las futuras generaciones",
                    "Solo usar recursos no renovables"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! El desarrollo sostenible significa usar los recursos naturales de forma responsable, sin agotarlos, para que las futuras generaciones también puedan usarlos."
            }
        ]
    },

    // =========================================
    // OA10: PAISAJES Y ADAPTACIÓN
    // =========================================
    "his_oa10_c1": {
        oa: "OA10",
        titulo: "Cómo nos adaptamos al paisaje",
        tipo: "contenido",
        proposito: "Hoy veremos cómo las personas se adaptan a diferentes paisajes y también cómo transformamos el ambiente.",
        contenido: `
            <h3>🏠 Vivir en diferentes paisajes</h3>
            
            <p>Los seres humanos hemos aprendido a vivir en casi todos los paisajes del mundo. Nos <strong>adaptamos</strong> al ambiente, pero también lo <strong>transformamos</strong>.</p>
            
            <div style="background:linear-gradient(135deg, rgba(33,150,243,0.2), rgba(3,169,244,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🔄 Adaptación vs Transformación</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <tr style="background:rgba(255,255,255,0.15);">
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Adaptación</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Transformación</th>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Nos ajustamos al ambiente</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Modificamos el ambiente</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Usar ropa abrigada en el frío</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Construir represas, carreteras</td>
                    </tr>
                </table>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🌍 Ejemplos de adaptación en América</h4>
                
                <p><strong>🏜️ En el desierto (Atacama, Chile):</strong></p>
                <ul style="margin:5px 0 15px 0;">
                    <li>Casas con paredes gruesas para el calor del día y frío de la noche</li>
                    <li>Sistemas de riego para aprovechar poca agua</li>
                    <li>Cultivo de plantas que necesitan poca agua</li>
                </ul>
                
                <p><strong>🌴 En la selva (Amazonas):</strong></p>
                <ul style="margin:5px 0 15px 0;">
                    <li>Casas elevadas sobre pilotes por las inundaciones</li>
                    <li>Uso de canoas para transportarse por los ríos</li>
                    <li>Recolección de frutos y plantas medicinales</li>
                </ul>
                
                <p><strong>🏔️ En la montaña (Andes):</strong></p>
                <ul style="margin:5px 0 15px 0;">
                    <li>Terrazas (andenes) para cultivar en pendientes</li>
                    <li>Uso de llamas y alpacas para transporte y lana</li>
                    <li>Casas de piedra que conservan el calor</li>
                </ul>
                
                <p><strong>❄️ En zonas frías (Patagonia):</strong></p>
                <ul style="margin:5px 0;">
                    <li>Casas bien aisladas del frío</li>
                    <li>Ganadería de ovejas adaptadas al clima</li>
                    <li>Ropa de lana y cuero</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,152,0,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🏗️ Transformaciones del paisaje</h4>
                <p>Los humanos también modificamos el paisaje:</p>
                <ul style="margin:10px 0;">
                    <li><strong>Ciudades:</strong> Donde había bosques o praderas, construimos edificios</li>
                    <li><strong>Carreteras:</strong> Conectamos lugares atravesando montañas y ríos</li>
                    <li><strong>Represas:</strong> Creamos lagos artificiales para generar electricidad</li>
                    <li><strong>Campos de cultivo:</strong> Convertimos bosques en tierras agrícolas</li>
                </ul>
                <p style="margin-top:15px; color:var(--accent-taylor);"><strong>⚠️ Importante:</strong> Algunas transformaciones pueden dañar el ambiente. Debemos buscar un equilibrio.</p>
            </div>
        `,
        preguntas: [
            {
                texto: "¿Cuál es un ejemplo de adaptación al ambiente?",
                opciones: [
                    "Construir una represa",
                    "Usar ropa abrigada en zonas frías",
                    "Talar un bosque para construir",
                    "Hacer una carretera"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Usar ropa abrigada es un ejemplo de adaptación: nos ajustamos al ambiente sin modificarlo. Construir represas o carreteras son transformaciones."
            },
            {
                texto: "¿Cómo se adaptaron los pueblos andinos para cultivar en las montañas?",
                opciones: [
                    "Construyeron invernaderos",
                    "Crearon terrazas o andenes en las laderas",
                    "Importaron toda la comida",
                    "Solo criaban animales"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los pueblos andinos construyeron terrazas (andenes) en las laderas de las montañas para poder cultivar en terrenos inclinados."
            },
            {
                texto: "¿Por qué en la selva amazónica las casas tradicionales están elevadas sobre pilotes?",
                opciones: [
                    "Para ver mejor el paisaje",
                    "Porque es más barato construir así",
                    "Para protegerse de las inundaciones",
                    "Para estar más cerca del sol"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! Las casas sobre pilotes son una adaptación a las frecuentes inundaciones de la selva amazónica. El agua pasa por debajo sin afectar la vivienda."
            }
        ]
    },

    // =========================================
    // OA11: ORGANIZACIÓN POLÍTICA DE CHILE
    // =========================================
    "his_oa11_c1": {
        oa: "OA11",
        titulo: "Las autoridades de Chile",
        tipo: "contenido",
        proposito: "Hoy conoceremos quiénes nos gobiernan en Chile: el Presidente, los ministros, los parlamentarios y los alcaldes.",
        contenido: `
            <h3>🇨🇱 ¿Cómo se organiza el gobierno de Chile?</h3>
            
            <p>Chile es una <strong>república democrática</strong>. Esto significa que las autoridades son elegidas por los ciudadanos y que el poder está dividido para que nadie tenga demasiado poder.</p>
            
            <div style="background:linear-gradient(135deg, rgba(0,82,165,0.2), rgba(213,0,50,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🏛️ Los tres poderes del Estado</h4>
                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <tr style="background:rgba(255,255,255,0.15);">
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Poder</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">¿Qué hace?</th>
                        <th style="padding:10px; border:1px solid rgba(255,255,255,0.2);">¿Quién lo ejerce?</th>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>Ejecutivo</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Gobierna y administra el país</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Presidente y Ministros</td>
                    </tr>
                    <tr style="background:rgba(255,255,255,0.1);">
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>Legislativo</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Crea las leyes</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Senadores y Diputados (Congreso)</td>
                    </tr>
                    <tr>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);"><strong>Judicial</strong></td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Aplica la justicia</td>
                        <td style="padding:10px; border:1px solid rgba(255,255,255,0.2);">Jueces y Tribunales</td>
                    </tr>
                </table>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>👔 El Presidente de la República</h4>
                <ul style="margin:10px 0;">
                    <li>Es la máxima autoridad del país</li>
                    <li>Es <strong>elegido</strong> por votación popular cada 4 años</li>
                    <li>Gobierna desde el Palacio de La Moneda en Santiago</li>
                    <li>Nombra a los ministros y dirige el gobierno</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>👥 Los Ministros</h4>
                <ul style="margin:10px 0;">
                    <li>Son <strong>nombrados</strong> por el Presidente (no elegidos por votación)</li>
                    <li>Cada uno se encarga de un área: Educación, Salud, Economía, etc.</li>
                    <li>Trabajan en los Ministerios</li>
                    <li>Ejemplo: El Ministro de Educación se encarga de los colegios</li>
                </ul>
            </div>
            
            <div style="background:rgba(76,175,80,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🏛️ El Congreso Nacional (Parlamento)</h4>
                <p>Está formado por dos cámaras que crean las leyes:</p>
                <ul style="margin:10px 0;">
                    <li><strong>Senadores:</strong> 50 senadores, elegidos por 8 años</li>
                    <li><strong>Diputados:</strong> 155 diputados, elegidos por 4 años</li>
                </ul>
                <p>Todos son <strong>elegidos</strong> por votación popular. El Congreso funciona en Valparaíso.</p>
            </div>
            
            <div style="background:rgba(255,193,7,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>🏘️ El Alcalde y la Municipalidad</h4>
                <ul style="margin:10px 0;">
                    <li>El <strong>alcalde</strong> es la autoridad de cada comuna</li>
                    <li>Es <strong>elegido</strong> por los vecinos cada 4 años</li>
                    <li>Se encarga de: aseo, alumbrado público, plazas, permisos, etc.</li>
                    <li>Trabaja con los <strong>concejales</strong>, también elegidos</li>
                </ul>
            </div>
        `,
        preguntas: [
            {
                texto: "¿Quién es la máxima autoridad del Poder Ejecutivo en Chile?",
                opciones: [
                    "El Alcalde",
                    "El Presidente de la República",
                    "Un Senador",
                    "Un Ministro"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! El Presidente de la República es la máxima autoridad del Poder Ejecutivo. Es elegido por votación popular cada 4 años."
            },
            {
                texto: "¿Cómo son nombrados los ministros?",
                opciones: [
                    "Por votación popular",
                    "Por el Congreso",
                    "Por el Presidente",
                    "Por los alcaldes"
                ],
                correcta: 2,
                retroalimentacion: "¡Exacto! Los ministros son nombrados por el Presidente de la República. No son elegidos por votación popular como el Presidente o los parlamentarios."
            },
            {
                texto: "¿Qué autoridades crean las leyes en Chile?",
                opciones: [
                    "El Presidente y los Ministros",
                    "Los Senadores y Diputados (Congreso)",
                    "Los Alcaldes",
                    "Los Jueces"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! El Congreso Nacional, formado por senadores y diputados, es el Poder Legislativo que crea las leyes. Funciona en Valparaíso."
            }
        ]
    },

    // =========================================
    // OA12: DERECHOS DE NIÑOS Y NIÑAS
    // =========================================
    "his_oa12_c1": {
        oa: "OA12",
        titulo: "Tus derechos como niño o niña",
        tipo: "contenido",
        proposito: "Hoy aprenderemos sobre tus derechos: lo que mereces por el simple hecho de ser niño o niña.",
        contenido: `
            <h3>⭐ Tus derechos son importantes</h3>
            
            <p>Todos los niños y niñas del mundo tienen <strong>derechos</strong>. Son cosas que mereces por el simple hecho de existir, y los adultos tienen el deber de respetarlos y protegerlos.</p>
            
            <div style="background:linear-gradient(135deg, rgba(244,143,177,0.2), rgba(156,39,176,0.2)); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📜 ¿De dónde vienen estos derechos?</h4>
                <p>En 1989, casi todos los países del mundo firmaron la <strong>Convención sobre los Derechos del Niño</strong>. Chile la firmó en 1990.</p>
                <p>Este acuerdo dice que todos los niños y niñas tienen los mismos derechos, sin importar su país, religión, idioma o condición.</p>
            </div>
            
            <div style="background:var(--bg-panel); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>📚 Tus principales derechos</h4>
                
                <div style="display:grid; gap:15px; margin-top:15px;">
                    <div style="background:rgba(33,150,243,0.2); padding:15px; border-radius:10px;">
                        <strong>🎓 Derecho a la educación</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a ir al colegio y aprender. La educación básica es gratuita y obligatoria.</p>
                    </div>
                    
                    <div style="background:rgba(76,175,80,0.2); padding:15px; border-radius:10px;">
                        <strong>🍎 Derecho a la alimentación</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a comer bien y no pasar hambre.</p>
                    </div>
                    
                    <div style="background:rgba(255,152,0,0.2); padding:15px; border-radius:10px;">
                        <strong>🏠 Derecho a la vivienda</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a vivir en un lugar seguro y protegido.</p>
                    </div>
                    
                    <div style="background:rgba(244,67,54,0.2); padding:15px; border-radius:10px;">
                        <strong>🏥 Derecho a la salud</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a recibir atención médica cuando estés enfermo.</p>
                    </div>
                    
                    <div style="background:rgba(156,39,176,0.2); padding:15px; border-radius:10px;">
                        <strong>🎮 Derecho al recreo y juego</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a descansar, jugar y divertirte.</p>
                    </div>
                    
                    <div style="background:rgba(0,188,212,0.2); padding:15px; border-radius:10px;">
                        <strong>🗣️ Derecho a expresarte</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a dar tu opinión y ser escuchado.</p>
                    </div>
                    
                    <div style="background:rgba(255,193,7,0.2); padding:15px; border-radius:10px;">
                        <strong>🛡️ Derecho a la protección</strong>
                        <p style="margin:5px 0 0 0;">Tienes derecho a ser protegido contra el abandono, la crueldad y el maltrato.</p>
                    </div>
                    
                    <div style="background:rgba(96,125,139,0.2); padding:15px; border-radius:10px;">
                        <strong>🚫 Derecho a no trabajar</strong>
                        <p style="margin:5px 0 0 0;">Los niños no deben trabajar antes de la edad apropiada. Tu trabajo es estudiar y crecer.</p>
                    </div>
                </div>
            </div>
            
            <div style="background:rgba(76,175,80,0.2); padding:20px; border-radius:15px; margin:20px 0;">
                <h4>✋ ¿Cómo proteger tus derechos?</h4>
                <ul style="margin:10px 0;">
                    <li>Conoce tus derechos (¡como estás haciendo ahora!)</li>
                    <li>Habla con un adulto de confianza si algo no está bien</li>
                    <li>En Chile puedes llamar al <strong>147</strong> (Fono Infancia) si necesitas ayuda</li>
                    <li>También existe el <strong>Defensor de la Niñez</strong> que protege tus derechos</li>
                </ul>
            </div>
        `,
        preguntas: [
            {
                texto: "¿Qué es un derecho de los niños y niñas?",
                opciones: [
                    "Algo que debes ganar con buenas notas",
                    "Un privilegio solo para algunos niños",
                    "Algo que mereces por el simple hecho de ser niño o niña",
                    "Una obligación que debes cumplir"
                ],
                correcta: 2,
                retroalimentacion: "¡Correcto! Los derechos son cosas que mereces por el simple hecho de existir. Todos los niños y niñas los tienen, sin importar su condición."
            },
            {
                texto: "¿Cuál de estos NO es un derecho de los niños?",
                opciones: [
                    "Derecho a la educación",
                    "Derecho a trabajar desde pequeños",
                    "Derecho a la salud",
                    "Derecho al juego y recreación"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Trabajar desde pequeños NO es un derecho, al contrario: los niños tienen derecho a NO trabajar antes de la edad apropiada. El trabajo de los niños es estudiar y crecer."
            },
            {
                texto: "Si un niño o niña necesita ayuda porque sus derechos no se respetan, ¿qué puede hacer?",
                opciones: [
                    "Quedarse callado",
                    "Hablar con un adulto de confianza o llamar al 147",
                    "Esperar a ser adulto para actuar",
                    "No hacer nada"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Si tus derechos no se respetan, puedes hablar con un adulto de confianza (padres, profesores) o llamar al 147 (Fono Infancia). También existe el Defensor de la Niñez."
            }
        ]
    }
};

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.CLASES_HISTORIA = CLASES_HISTORIA;
}
