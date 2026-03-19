// =============================================
// CLASES DE CIENCIAS NATURALES 4° BÁSICO
// Alineado con temario MINEDUC exámenes libres
// =============================================

const CLASES_CIENCIAS = {
    // =========================================
    // OA1: ECOSISTEMAS - Componentes
    // =========================================
    "cie_oa1_c1": {
        oa: "OA1",
        titulo: "¿Qué es un ecosistema?",
        tipo: "contenido",
        proposito: "Hoy aprenderemos qué es un ecosistema y cómo los seres vivos y no vivos conviven juntos, ¡como en tu propio barrio!",
        contenido: `
            <h3>🌿 Un ecosistema es como un barrio de la naturaleza</h3>
            
            <p>Imagina tu barrio: hay casas, personas, perros, árboles, agua en las cañerías, aire que respiras, sol que calienta... Todos estos elementos conviven juntos.</p>
            
            <p><strong>Un ecosistema funciona igual:</strong> es un lugar donde seres vivos y elementos no vivos conviven e interactúan entre sí.</p>
            
            <div style="background:rgba(76,175,80,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌱 Factores BIÓTICOS (con vida)</h4>
                <p>Son todos los seres vivos del ecosistema:</p>
                <ul>
                    <li>🌳 Plantas (árboles, arbustos, pasto, algas)</li>
                    <li>🐦 Animales (aves, insectos, peces, mamíferos)</li>
                    <li>🍄 Hongos (como los champiñones)</li>
                    <li>🦠 Bacterias (aunque no las veas, están ahí)</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🪨 Factores ABIÓTICOS (sin vida)</h4>
                <p>Son las cosas que NO tienen vida pero son muy importantes:</p>
                <ul>
                    <li>☀️ Luz del sol (da energía a las plantas)</li>
                    <li>💧 Agua (todos la necesitan para vivir)</li>
                    <li>🌡️ Temperatura (hace calor o frío)</li>
                    <li>💨 Aire (tiene el oxígeno que respiramos)</li>
                    <li>🪨 Suelo y rocas (donde crecen las plantas)</li>
                </ul>
            </div>
            
            <h4>🔗 ¿Cómo interactúan?</h4>
            <p>Piensa en un jardín:</p>
            <ul>
                <li>Las plantas necesitan <strong>agua y luz del sol</strong> para crecer</li>
                <li>Los gusanos viven en la <strong>tierra húmeda</strong></li>
                <li>Los pájaros comen <strong>gusanos y semillas</strong></li>
                <li>Si no hay agua, las plantas mueren y los animales se van</li>
            </ul>
            
            <p><strong>💡 Recuerda:</strong> Todo en un ecosistema está conectado. Si cambia un elemento, afecta a los demás.</p>
        `,
        preguntas: [
            {
                texto: "¿Cuál de estos es un factor BIÓTICO (con vida)?",
                opciones: ["El agua del río", "Un árbol", "La temperatura", "Las rocas"],
                correcta: 1,
                retroalimentacion: "¡Correcto! El árbol es un ser vivo, por eso es un factor biótico. El agua, la temperatura y las rocas son abióticos porque no tienen vida."
            },
            {
                texto: "¿Qué pasaría si no lloviera por muchos meses en un bosque?",
                opciones: [
                    "Nada, los animales no necesitan agua",
                    "Las plantas morirían y los animales tendrían que irse o morir",
                    "Solo afectaría a los peces",
                    "Los árboles crecerían más rápido"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Sin agua (factor abiótico), las plantas mueren y los animales pierden su alimento y agua, mostrando cómo todo está conectado."
            },
            {
                texto: "¿Cuál es un factor ABIÓTICO de un lago?",
                opciones: ["Los peces", "Las algas", "La temperatura del agua", "Los insectos"],
                correcta: 2,
                retroalimentacion: "¡Muy bien! La temperatura es un factor abiótico porque no tiene vida. Los peces, algas e insectos son bióticos porque están vivos."
            }
        ]
    },
    
    "cie_oa1_c2": {
        oa: "OA1",
        titulo: "Ecosistemas de Chile",
        tipo: "contenido",
        proposito: "Hoy viajaremos por Chile para conocer sus diferentes ecosistemas: el desierto, el bosque, el mar y la Patagonia.",
        contenido: `
            <h3>🇨🇱 Los ecosistemas de Chile</h3>
            
            <p>Chile es un país largo y angosto, por eso tiene muchos ecosistemas diferentes. ¡Es como tener muchos mundos en un solo país!</p>
            
            <div style="background:rgba(255,193,7,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🏜️ Desierto de Atacama (Norte)</h4>
                <p><strong>¿Cómo es?</strong> Muy seco y caluroso de día, frío de noche. Casi no llueve.</p>
                <p><strong>Factores abióticos:</strong> Poca agua, mucho sol, temperaturas extremas, suelo rocoso y arenoso.</p>
                <p><strong>Seres vivos:</strong> Cactus (guardan agua), zorros, lagartijas, algunas aves como el cóndor.</p>
                <p><strong>Dato curioso:</strong> ¡Es el desierto más seco del mundo!</p>
            </div>
            
            <div style="background:rgba(76,175,80,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌲 Bosque Valdiviano (Sur)</h4>
                <p><strong>¿Cómo es?</strong> Húmedo, llueve mucho, temperaturas suaves.</p>
                <p><strong>Factores abióticos:</strong> Mucha agua, humedad, suelo rico en nutrientes.</p>
                <p><strong>Seres vivos:</strong> Árboles gigantes (alerces, araucarias), pudúes, pumas, monitos del monte, copihues.</p>
                <p><strong>Dato curioso:</strong> Algunos árboles tienen más de 3.000 años.</p>
            </div>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌊 Ecosistema Marino (Costa)</h4>
                <p><strong>¿Cómo es?</strong> Agua salada, corrientes, olas.</p>
                <p><strong>Factores abióticos:</strong> Salinidad del agua, temperatura del mar, luz que entra al agua.</p>
                <p><strong>Seres vivos:</strong> Peces, algas (cochayuyo), lobos marinos, pingüinos, gaviotas, ballenas.</p>
                <p><strong>Dato curioso:</strong> El mar de Chile es muy rico en nutrientes por la Corriente de Humboldt.</p>
            </div>
            
            <div style="background:rgba(156,39,176,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>❄️ Patagonia y Zona Austral (Extremo Sur)</h4>
                <p><strong>¿Cómo es?</strong> Muy frío, vientos fuertes, glaciares.</p>
                <p><strong>Factores abióticos:</strong> Bajas temperaturas, mucho viento, hielo, poca luz en invierno.</p>
                <p><strong>Seres vivos:</strong> Guanacos, huemules, cóndores, pingüinos, ñandúes.</p>
            </div>
            
            <p><strong>💡 Importante:</strong> Cada ecosistema tiene condiciones diferentes, y los seres vivos que habitan ahí están adaptados a esas condiciones.</p>
        `,
        preguntas: [
            {
                texto: "¿Por qué los cactus pueden vivir en el desierto de Atacama?",
                opciones: [
                    "Porque necesitan mucha agua",
                    "Porque pueden guardar agua en su interior",
                    "Porque les gusta el frío",
                    "Porque necesitan mucha sombra"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los cactus tienen una adaptación especial: pueden guardar agua en su tallo gordo para sobrevivir cuando no llueve."
            },
            {
                texto: "En el bosque valdiviano llueve mucho. ¿Qué tipo de factor es la lluvia?",
                opciones: ["Biótico", "Abiótico", "Animal", "Vegetal"],
                correcta: 1,
                retroalimentacion: "¡Correcto! La lluvia (agua) es un factor abiótico porque no tiene vida, pero es muy importante para los seres vivos del bosque."
            },
            {
                texto: "Si la temperatura del mar subiera mucho, ¿qué podría pasar?",
                opciones: [
                    "Los peces estarían más cómodos",
                    "No pasaría nada",
                    "Algunos animales marinos podrían morir o irse",
                    "Habría más algas"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! Los animales marinos están adaptados a cierta temperatura. Si cambia mucho, les afecta y pueden morir o tener que buscar aguas más frías."
            }
        ]
    },
    
    // =========================================
    // OA2: ADAPTACIONES de plantas y animales
    // =========================================
    "cie_oa2_c1": {
        oa: "OA2",
        titulo: "Adaptaciones de las plantas",
        tipo: "contenido",
        proposito: "Hoy descubriremos cómo las plantas tienen superpoderes especiales para sobrevivir en diferentes lugares.",
        contenido: `
            <h3>🌵 ¿Por qué las plantas son diferentes?</h3>
            
            <p>Imagina que te mudas a un lugar muy frío. ¿Qué harías? Probablemente usarías ropa abrigada, ¿verdad? Las plantas no pueden ponerse ropa, pero tienen otras formas de adaptarse.</p>
            
            <p><strong>Una adaptación</strong> es una característica especial que ayuda a un ser vivo a sobrevivir en su ambiente.</p>
            
            <div style="background:rgba(255,193,7,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌵 Plantas del desierto: El Cactus</h4>
                <p><strong>Problema:</strong> Casi no llueve, hace mucho calor.</p>
                <p><strong>Adaptaciones:</strong></p>
                <ul>
                    <li>🔸 <strong>Tallo gordo:</strong> Guarda agua como una botella</li>
                    <li>🔸 <strong>Espinas en vez de hojas:</strong> Las hojas pierden agua, las espinas no</li>
                    <li>🔸 <strong>Raíces largas:</strong> Buscan agua muy profundo en la tierra</li>
                    <li>🔸 <strong>Piel gruesa:</strong> Evita que el agua se evapore</li>
                </ul>
            </div>
            
            <div style="background:rgba(233,30,99,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌺 El Copihue (Flor nacional de Chile)</h4>
                <p><strong>Vive en:</strong> Bosques húmedos del sur de Chile.</p>
                <p><strong>Adaptaciones:</strong></p>
                <ul>
                    <li>🔸 <strong>Es enredadera:</strong> Trepa por los árboles para alcanzar la luz</li>
                    <li>🔸 <strong>Flores grandes y coloridas:</strong> Atraen a los picaflores que la polinizan</li>
                    <li>🔸 <strong>Hojas gruesas:</strong> Resisten la humedad sin pudrirse</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌿 El Cochayuyo (Alga marina)</h4>
                <p><strong>Vive en:</strong> El mar, pegado a las rocas de la costa.</p>
                <p><strong>Adaptaciones:</strong></p>
                <ul>
                    <li>🔸 <strong>Cuerpo flexible:</strong> Se mueve con las olas sin romperse</li>
                    <li>🔸 <strong>Raíces especiales (rizoides):</strong> Se pegan fuerte a las rocas</li>
                    <li>🔸 <strong>Flota cerca de la superficie:</strong> Para recibir luz del sol</li>
                </ul>
            </div>
            
            <p><strong>💡 Recuerda:</strong> Cada planta tiene adaptaciones que le permiten sobrevivir en SU ambiente. Si la pones en otro lugar, probablemente no sobreviviría.</p>
        `,
        preguntas: [
            {
                texto: "¿Por qué los cactus tienen espinas en vez de hojas normales?",
                opciones: [
                    "Para verse más bonitos",
                    "Para defenderse de los animales solamente",
                    "Para perder menos agua",
                    "Para crecer más rápido"
                ],
                correcta: 2,
                retroalimentacion: "¡Correcto! Las espinas son hojas modificadas que pierden mucha menos agua que las hojas normales. ¡Es una adaptación perfecta para el desierto!"
            },
            {
                texto: "¿Qué adaptación tiene el copihue para conseguir luz en el bosque?",
                opciones: [
                    "Crece bajo tierra",
                    "Trepa por los árboles como enredadera",
                    "Tiene hojas gigantes",
                    "Brilla en la oscuridad"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! El copihue es una enredadera que trepa por los árboles del bosque para alcanzar la luz del sol que entra desde arriba."
            },
            {
                texto: "¿Por qué el cochayuyo necesita un cuerpo flexible?",
                opciones: [
                    "Para nadar rápido",
                    "Para escapar de los depredadores",
                    "Para moverse con las olas sin romperse",
                    "Para enterrarse en la arena"
                ],
                correcta: 2,
                retroalimentacion: "¡Muy bien! Las olas del mar son muy fuertes. El cuerpo flexible del cochayuyo le permite moverse con el agua sin quebrarse."
            }
        ]
    },
    
    "cie_oa2_c2": {
        oa: "OA2",
        titulo: "Adaptaciones de los animales",
        tipo: "contenido",
        proposito: "Hoy veremos cómo los animales tienen características especiales en su cuerpo y comportamiento para sobrevivir.",
        contenido: `
            <h3>🦎 Adaptaciones de los animales</h3>
            
            <p>Los animales también tienen características especiales que les ayudan a sobrevivir. Estas adaptaciones pueden ser de tres tipos:</p>
            
            <div style="background:rgba(76,175,80,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>1️⃣ Adaptaciones ESTRUCTURALES (del cuerpo)</h4>
                <p>Son cambios en la forma del cuerpo que puedes ver:</p>
                <ul>
                    <li>🦆 <strong>Patos:</strong> Patas con membranas (como aletas) para nadar mejor</li>
                    <li>🦁 <strong>Puma:</strong> Colmillos filosos para desgarrar carne</li>
                    <li>🐧 <strong>Pingüinos:</strong> Alas convertidas en aletas para nadar (no pueden volar)</li>
                    <li>🦅 <strong>Albatros:</strong> Alas muy largas para volar grandes distancias</li>
                </ul>
            </div>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>2️⃣ Adaptaciones FISIOLÓGICAS (del funcionamiento del cuerpo)</h4>
                <p>Son cambios internos que no puedes ver fácilmente:</p>
                <ul>
                    <li>🐟 <strong>Peces:</strong> Tienen branquias para respirar bajo el agua</li>
                    <li>🦊 <strong>Zorro chilote:</strong> Pelaje denso que lo protege del frío y la lluvia</li>
                    <li>🐪 <strong>Camellos:</strong> Pueden pasar días sin tomar agua</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,152,0,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>3️⃣ Adaptaciones CONDUCTUALES (comportamiento)</h4>
                <p>Son cosas que los animales HACEN para sobrevivir:</p>
                <ul>
                    <li>🐻 <strong>Hibernación:</strong> Algunos animales duermen todo el invierno cuando hace mucho frío y no hay comida (ej: monito del monte)</li>
                    <li>🦅 <strong>Migración:</strong> Las aves viajan a lugares más cálidos en invierno (ej: playero ártico viaja desde Alaska hasta Chile)</li>
                    <li>🦎 <strong>Camuflaje:</strong> Algunos animales se esconden cambiando de color o pareciéndose a su entorno</li>
                </ul>
            </div>
            
            <h4>🦎 El Camuflaje: ¡Maestros del escondite!</h4>
            <p>Algunos animales tienen colores o formas que los hacen parecer parte del ambiente:</p>
            <ul>
                <li>El <strong>insecto palo</strong> parece una ramita</li>
                <li>La <strong>mariposa hoja</strong> parece una hoja seca</li>
                <li>El <strong>pulpo</strong> cambia de color para mezclarse con las rocas</li>
            </ul>
            
            <p><strong>💡 Recuerda:</strong> Las adaptaciones ayudan a los animales a conseguir comida, escapar de depredadores y sobrevivir en su ambiente.</p>
        `,
        preguntas: [
            {
                texto: "Un pato tiene patas con membranas entre los dedos. ¿Qué tipo de adaptación es?",
                opciones: ["Conductual", "Fisiológica", "Estructural", "Migratoria"],
                correcta: 2,
                retroalimentacion: "¡Correcto! Es una adaptación estructural porque es un cambio en la forma del cuerpo que puedes ver. Le ayuda a nadar mejor."
            },
            {
                texto: "¿Qué hacen algunos animales cuando llega el invierno y no hay comida?",
                opciones: [
                    "Comen más rápido",
                    "Hibernan (duermen profundamente)",
                    "Cambian de color",
                    "Crecen más pelo"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! La hibernación es una adaptación conductual. El animal duerme profundamente durante el invierno, usando poca energía hasta que vuelve el calor y la comida."
            },
            {
                texto: "¿Por qué un insecto palo se parece a una ramita?",
                opciones: [
                    "Porque le gusta",
                    "Para que los depredadores no lo vean (camuflaje)",
                    "Para volar mejor",
                    "Para comer más"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! El camuflaje es una adaptación que ayuda a los animales a esconderse de sus depredadores pareciendo parte del ambiente."
            }
        ]
    },
    
    // =========================================
    // OA3: CADENAS ALIMENTARIAS
    // =========================================
    "cie_oa3_c1": {
        oa: "OA3",
        titulo: "Productores, consumidores y descomponedores",
        tipo: "contenido",
        proposito: "Hoy aprenderemos cómo se alimentan los seres vivos y los tres grupos importantes: los que hacen comida, los que la comen y los que reciclan.",
        contenido: `
            <h3>🍽️ ¿Cómo se alimentan los seres vivos?</h3>
            
            <p>Piensa en tu almuerzo: tú comes, pero no fabricas tu comida desde cero. ¿De dónde viene la energía que necesitas? ¡De otros seres vivos!</p>
            
            <p>Según cómo obtienen su alimento, los seres vivos se clasifican en tres grupos:</p>
            
            <div style="background:rgba(76,175,80,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌱 PRODUCTORES (hacen su propia comida)</h4>
                <p><strong>¿Quiénes son?</strong> Las plantas, algas y algunas bacterias.</p>
                <p><strong>¿Cómo lo hacen?</strong> Usan la <strong>fotosíntesis</strong>:</p>
                <ul>
                    <li>☀️ Toman energía del <strong>sol</strong></li>
                    <li>💧 Absorben <strong>agua</strong> por las raíces</li>
                    <li>💨 Toman <strong>dióxido de carbono</strong> del aire</li>
                    <li>🍬 Producen su propio alimento (azúcares)</li>
                </ul>
                <p><strong>Ejemplo:</strong> Un árbol, el pasto, las algas del mar.</p>
                <p><em>Son la BASE de toda cadena alimentaria. Sin ellos, no habría comida para nadie.</em></p>
            </div>
            
            <div style="background:rgba(255,152,0,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🐄 CONSUMIDORES (comen a otros seres vivos)</h4>
                <p><strong>¿Quiénes son?</strong> Los animales (¡incluyéndote a ti!).</p>
                <p><strong>Se dividen en:</strong></p>
                <ul>
                    <li>🥬 <strong>Herbívoros:</strong> Comen plantas (vaca, conejo, guanaco)</li>
                    <li>🥩 <strong>Carnívoros:</strong> Comen otros animales (puma, águila, tiburón)</li>
                    <li>🍕 <strong>Omnívoros:</strong> Comen plantas Y animales (cerdo, oso, humanos)</li>
                </ul>
            </div>
            
            <div style="background:rgba(121,85,72,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🍄 DESCOMPONEDORES (reciclan la materia)</h4>
                <p><strong>¿Quiénes son?</strong> Hongos, bacterias y algunos animales como lombrices.</p>
                <p><strong>¿Qué hacen?</strong></p>
                <ul>
                    <li>Descomponen los restos de animales y plantas muertas</li>
                    <li>Transforman los desechos en nutrientes para el suelo</li>
                    <li>Las plantas usan esos nutrientes para crecer</li>
                </ul>
                <p><strong>Ejemplo:</strong> Los hongos que crecen en un tronco caído están descomponiéndolo.</p>
                <p><em>Son los "recicladores" de la naturaleza. ¡Sin ellos, todo estaría lleno de restos!</em></p>
            </div>
            
            <p><strong>💡 El ciclo de la vida:</strong> Los productores hacen comida → Los consumidores la comen → Los descomponedores reciclan los restos → Los nutrientes vuelven al suelo → Las plantas los usan para crecer → ¡Y el ciclo continúa!</p>
        `,
        preguntas: [
            {
                texto: "¿Por qué las plantas se llaman 'productores'?",
                opciones: [
                    "Porque producen oxígeno solamente",
                    "Porque producen su propio alimento usando fotosíntesis",
                    "Porque producen semillas",
                    "Porque producen flores bonitas"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Las plantas son productores porque PRODUCEN su propio alimento usando la luz del sol, agua y aire. No necesitan comer a otros seres vivos."
            },
            {
                texto: "Un conejo come pasto. ¿Qué tipo de consumidor es?",
                opciones: ["Carnívoro", "Herbívoro", "Omnívoro", "Descomponedor"],
                correcta: 1,
                retroalimentacion: "¡Correcto! El conejo es herbívoro porque solo come plantas (pasto, zanahorias, hojas). Los herbívoros obtienen su energía de las plantas."
            },
            {
                texto: "¿Qué pasaría si no existieran los descomponedores?",
                opciones: [
                    "Nada importante",
                    "Los restos de animales y plantas se acumularían y no volverían nutrientes al suelo",
                    "Habría más plantas",
                    "Los animales comerían más"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Sin descomponedores, los restos se acumularían y los nutrientes no volverían al suelo. Las plantas no podrían crecer bien y todo el ecosistema se afectaría."
            }
        ]
    },
    
    "cie_oa3_c2": {
        oa: "OA3",
        titulo: "Cadenas alimentarias",
        tipo: "contenido",
        proposito: "Hoy aprenderemos a leer las cadenas alimentarias: el camino que sigue la comida de un ser vivo a otro.",
        contenido: `
            <h3>⛓️ Cadenas alimentarias: ¿Quién se come a quién?</h3>
            
            <p>Una <strong>cadena alimentaria</strong> muestra cómo la energía (el alimento) pasa de un ser vivo a otro. Es como un "camino de la comida".</p>
            
            <h4>🔗 ¿Cómo se representa?</h4>
            <p>Usamos flechas que significan "es comido por" o "da energía a":</p>
            
            <div style="background:var(--bg-panel);padding:25px;border-radius:15px;margin:20px 0;text-align:center;">
                <p style="font-size:1.3rem;">🌿 Pasto → 🐰 Conejo → 🦊 Zorro</p>
                <p style="color:var(--text-dim);margin-top:10px;">La flecha significa: "es comido por"</p>
                <p style="color:var(--text-dim);">El pasto es comido por el conejo. El conejo es comido por el zorro.</p>
            </div>
            
            <h4>📊 Los niveles tróficos</h4>
            <p>Cada posición en la cadena se llama "nivel trófico":</p>
            
            <div style="background:rgba(76,175,80,0.15);padding:15px;border-radius:10px;margin:10px 0;">
                <strong>1° Nivel - PRODUCTORES:</strong> Las plantas (hacen su comida)
            </div>
            <div style="background:rgba(255,193,7,0.15);padding:15px;border-radius:10px;margin:10px 0;">
                <strong>2° Nivel - CONSUMIDORES PRIMARIOS:</strong> Herbívoros (comen plantas)
            </div>
            <div style="background:rgba(255,152,0,0.15);padding:15px;border-radius:10px;margin:10px 0;">
                <strong>3° Nivel - CONSUMIDORES SECUNDARIOS:</strong> Carnívoros (comen herbívoros)
            </div>
            <div style="background:rgba(121,85,72,0.15);padding:15px;border-radius:10px;margin:10px 0;">
                <strong>En todos los niveles - DESCOMPONEDORES:</strong> Descomponen los restos de todos
            </div>
            
            <h4>🇨🇱 Ejemplo: Cadena del bosque chileno</h4>
            <div style="background:var(--bg-panel);padding:20px;border-radius:15px;margin:20px 0;text-align:center;">
                <p style="font-size:1.2rem;">☀️ Sol → 🌳 Hojas del árbol → 🐌 Caracol → 🐦 Loica</p>
                <p style="margin-top:15px;">🍄 Bacterias y hongos (descomponen los restos de todos)</p>
            </div>
            
            <h4>⚠️ ¿Qué pasa si falta un eslabón?</h4>
            <p>Si desaparece un ser vivo de la cadena, afecta a todos los demás:</p>
            <ul>
                <li>Si desaparecen las plantas → los herbívoros no tienen comida → mueren → los carnívoros tampoco tienen comida</li>
                <li>Si desaparecen los herbívoros → las plantas crecen demasiado → los carnívoros no tienen qué comer</li>
                <li>Si desaparecen los carnívoros → los herbívoros aumentan mucho → se comen todas las plantas</li>
            </ul>
            
            <p><strong>💡 Recuerda:</strong> Todos los seres vivos están conectados. Si cambias uno, afectas a los demás.</p>
        `,
        preguntas: [
            {
                texto: "En la cadena: Algas → Krill → Sardina → León marino. ¿Quién es el consumidor primario?",
                opciones: ["Las algas", "El krill", "La sardina", "El león marino"],
                correcta: 1,
                retroalimentacion: "¡Correcto! El krill es el consumidor primario porque come directamente al productor (las algas). Es el primer animal de la cadena."
            },
            {
                texto: "¿Qué pasaría si en un bosque desaparecieran todos los conejos?",
                opciones: [
                    "Nada cambiaría",
                    "El pasto crecería mucho y los zorros no tendrían qué comer",
                    "Habría más zorros",
                    "Las plantas morirían"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Sin conejos (herbívoros), el pasto crecería sin control. Y los zorros (carnívoros) perderían su alimento y tendrían que irse o morir."
            },
            {
                texto: "¿Por qué los productores son siempre el PRIMER nivel de la cadena?",
                opciones: [
                    "Porque son los más grandes",
                    "Porque son los únicos que fabrican alimento usando la luz del sol",
                    "Porque son los más importantes",
                    "Porque están en el suelo"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los productores (plantas) son la BASE porque son los únicos que crean alimento desde cero usando la energía del sol. Toda la energía de la cadena comienza con ellos."
            }
        ]
    },
    
    // =========================================
    // OA6: SISTEMA LOCOMOTOR
    // =========================================
    "cie_oa6_c1": {
        oa: "OA6",
        titulo: "Huesos, músculos y articulaciones",
        tipo: "contenido",
        proposito: "Hoy conoceremos las partes de tu cuerpo que te permiten moverte: huesos, músculos, articulaciones y tendones.",
        contenido: `
            <h3>🦴 ¿Cómo nos movemos?</h3>
            
            <p>Cada vez que caminas, escribes o bailas, tu cuerpo hace un trabajo increíble. ¡Vamos a conocer las estructuras que te permiten moverte!</p>
            
            <div style="background:rgba(255,255,255,0.1);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🦴 LOS HUESOS (El esqueleto)</h4>
                <p><strong>¿Qué son?</strong> Son estructuras duras que forman el esqueleto de tu cuerpo.</p>
                <p><strong>¿Para qué sirven?</strong></p>
                <ul>
                    <li>Dan FORMA a tu cuerpo (sin ellos serías como una medusa)</li>
                    <li>PROTEGEN órganos importantes (el cráneo protege el cerebro, las costillas protegen el corazón)</li>
                    <li>Permiten el MOVIMIENTO junto con los músculos</li>
                </ul>
                <p><strong>Ejemplos:</strong> Fémur (hueso del muslo), húmero (brazo), cráneo, costillas, columna vertebral.</p>
            </div>
            
            <div style="background:rgba(244,67,54,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>💪 LOS MÚSCULOS</h4>
                <p><strong>¿Qué son?</strong> Son tejidos blandos que pueden contraerse (acortarse) y relajarse (alargarse).</p>
                <p><strong>¿Cómo funcionan?</strong></p>
                <ul>
                    <li>Los músculos se <strong>contraen</strong> (se hacen más cortos y gruesos)</li>
                    <li>Al contraerse, <strong>tiran de los huesos</strong> y producen movimiento</li>
                    <li>Trabajan en <strong>pares opuestos</strong>: mientras uno se contrae, el otro se relaja</li>
                </ul>
                <p><strong>Ejemplo:</strong> El bíceps y el tríceps en tu brazo.</p>
            </div>
            
            <div style="background:rgba(156,39,176,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🔗 LAS ARTICULACIONES</h4>
                <p><strong>¿Qué son?</strong> Son los lugares donde se unen dos o más huesos.</p>
                <p><strong>¿Para qué sirven?</strong></p>
                <ul>
                    <li>Permiten que los huesos se <strong>muevan</strong> sin chocar entre sí</li>
                    <li>Funcionan como <strong>bisagras</strong> de una puerta</li>
                </ul>
                <p><strong>Ejemplos:</strong> Rodilla, codo, hombro, cadera, muñeca.</p>
            </div>
            
            <div style="background:rgba(255,193,7,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🎗️ TENDONES Y LIGAMENTOS</h4>
                <ul>
                    <li><strong>Tendones:</strong> Unen los músculos a los huesos (como cuerdas muy resistentes)</li>
                    <li><strong>Ligamentos:</strong> Unen hueso con hueso en las articulaciones</li>
                </ul>
            </div>
            
            <h4>💡 ¿Cómo funciona todo junto?</h4>
            <p>Cuando quieres doblar el brazo:</p>
            <ol>
                <li>Tu cerebro envía la orden: "¡doblar el brazo!"</li>
                <li>El <strong>bíceps se contrae</strong> (se acorta)</li>
                <li>El <strong>tendón tira del hueso</strong> del antebrazo</li>
                <li>La <strong>articulación del codo</strong> permite que se doble</li>
                <li>El <strong>tríceps se relaja</strong> (se alarga) para permitir el movimiento</li>
            </ol>
        `,
        preguntas: [
            {
                texto: "¿Qué función cumplen los huesos además de permitir el movimiento?",
                opciones: [
                    "Solo dan forma al cuerpo",
                    "Protegen órganos importantes como el cerebro y el corazón",
                    "Producen energía",
                    "Almacenan agua"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Los huesos tienen varias funciones: dan forma al cuerpo, permiten el movimiento y PROTEGEN órganos importantes. El cráneo protege el cerebro, las costillas protegen el corazón y pulmones."
            },
            {
                texto: "¿Qué pasa cuando un músculo se CONTRAE?",
                opciones: [
                    "Se hace más largo",
                    "Se hace más corto y grueso",
                    "Desaparece",
                    "Se vuelve más blando"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Cuando un músculo se contrae, se hace más corto y grueso. Al hacerlo, tira del hueso al que está unido y produce el movimiento."
            },
            {
                texto: "¿Qué estructura une un músculo con un hueso?",
                opciones: ["Ligamento", "Articulación", "Tendón", "Otro hueso"],
                correcta: 2,
                retroalimentacion: "¡Muy bien! El tendón une el músculo al hueso. Es como una cuerda muy resistente. Los ligamentos, en cambio, unen hueso con hueso."
            }
        ]
    },
    
    // =========================================
    // OA7: SISTEMA NERVIOSO
    // =========================================
    "cie_oa7_c1": {
        oa: "OA7",
        titulo: "El sistema nervioso",
        tipo: "contenido",
        proposito: "Hoy conoceremos el sistema nervioso: el cerebro, la médula espinal y los nervios que controlan todo tu cuerpo.",
        contenido: `
            <h3>🧠 El sistema nervioso: El director de tu cuerpo</h3>
            
            <p>Imagina que tu cuerpo es una orquesta. ¿Quién dirige a todos los músicos para que toquen juntos? ¡El director! En tu cuerpo, el <strong>sistema nervioso</strong> es ese director.</p>
            
            <p>El sistema nervioso controla TODO lo que haces: pensar, sentir, moverte, respirar, y hasta los latidos de tu corazón.</p>
            
            <div style="background:rgba(156,39,176,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🧠 EL CEREBRO (El jefe)</h4>
                <p><strong>¿Dónde está?</strong> Dentro del cráneo, protegido por los huesos.</p>
                <p><strong>¿Qué hace?</strong></p>
                <ul>
                    <li>🧠 <strong>Piensa:</strong> Resuelve problemas, hace tareas de matemáticas</li>
                    <li>💭 <strong>Recuerda:</strong> Guarda tus recuerdos y lo que aprendes</li>
                    <li>❤️ <strong>Siente:</strong> Procesa emociones como alegría, tristeza, miedo</li>
                    <li>🎮 <strong>Controla:</strong> Decide tus movimientos voluntarios (caminar, escribir)</li>
                    <li>👁️ <strong>Procesa:</strong> Recibe información de tus sentidos (lo que ves, oyes, tocas)</li>
                </ul>
                <p><em>¡Es como la computadora más poderosa del mundo!</em></p>
            </div>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🦴 LA MÉDULA ESPINAL (La carretera principal)</h4>
                <p><strong>¿Dónde está?</strong> Dentro de la columna vertebral (la protege).</p>
                <p><strong>¿Qué hace?</strong></p>
                <ul>
                    <li>📬 <strong>Transporta información</strong> entre el cerebro y el resto del cuerpo</li>
                    <li>⚡ <strong>Controla los reflejos</strong> (respuestas automáticas muy rápidas)</li>
                </ul>
                <p><strong>Ejemplo de reflejo:</strong> Cuando tocas algo muy caliente, retiras la mano ANTES de pensar. ¡La médula lo hace automáticamente para protegerte!</p>
            </div>
            
            <div style="background:rgba(76,175,80,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🔌 LOS NERVIOS (Los cables)</h4>
                <p><strong>¿Qué son?</strong> Fibras largas que recorren todo el cuerpo.</p>
                <p><strong>¿Qué hacen?</strong></p>
                <ul>
                    <li>Llevan mensajes <strong>DESDE los sentidos HACIA el cerebro</strong> (lo que sientes)</li>
                    <li>Llevan órdenes <strong>DESDE el cerebro HACIA los músculos</strong> (los movimientos)</li>
                </ul>
                <p><em>Son como cables eléctricos que conectan todo.</em></p>
            </div>
            
            <h4>📬 ¿Cómo funciona? Ejemplo:</h4>
            <p>Estás caminando y ves una pelota:</p>
            <ol>
                <li>👁️ Tus <strong>ojos</strong> ven la pelota</li>
                <li>🔌 Los <strong>nervios</strong> llevan esa información al cerebro</li>
                <li>🧠 El <strong>cerebro</strong> decide: "¡Voy a patearla!"</li>
                <li>🔌 Los <strong>nervios</strong> llevan la orden a los músculos de la pierna</li>
                <li>🦵 Los <strong>músculos</strong> se mueven y pateas la pelota</li>
            </ol>
            <p>¡Todo esto pasa en menos de un segundo!</p>
        `,
        preguntas: [
            {
                texto: "¿Cuál es la función principal del cerebro?",
                opciones: [
                    "Bombear sangre",
                    "Procesar información, pensar, sentir y controlar el cuerpo",
                    "Digerir la comida",
                    "Producir oxígeno"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! El cerebro es el centro de control. Procesa la información de tus sentidos, te permite pensar, sentir emociones y controla tus movimientos."
            },
            {
                texto: "Cuando tocas algo muy caliente y retiras la mano inmediatamente sin pensar, ¿qué estructura controla esa respuesta?",
                opciones: ["El cerebro", "La médula espinal", "Los músculos", "El corazón"],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los reflejos son controlados por la médula espinal. Son respuestas automáticas muy rápidas que te protegen. ¡No necesitas pensar para retirar la mano de algo caliente!"
            },
            {
                texto: "¿Qué función cumplen los nervios?",
                opciones: [
                    "Producir sangre",
                    "Transportar información entre el cerebro y el resto del cuerpo",
                    "Digerir alimentos",
                    "Producir hormonas"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los nervios son como cables que transportan mensajes. Llevan información de los sentidos al cerebro, y llevan órdenes del cerebro a los músculos."
            }
        ]
    },
    
    // =========================================
    // OA10: ESTADOS DE LA MATERIA
    // =========================================
    "cie_oa10_c1": {
        oa: "OA10",
        titulo: "Los tres estados de la materia",
        tipo: "contenido",
        proposito: "Hoy aprenderemos que todo lo que existe puede ser sólido, líquido o gaseoso, ¡como el hielo, el agua y el vapor!",
        contenido: `
            <h3>🧊💧💨 Los tres estados de la materia</h3>
            
            <p>Todo lo que existe y ocupa un lugar en el espacio es <strong>materia</strong>. Tu cuerpo, el agua, el aire, una mesa... ¡todo es materia!</p>
            
            <p>La materia puede estar en tres estados diferentes:</p>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🧊 ESTADO SÓLIDO</h4>
                <p><strong>Ejemplos:</strong> Hielo, madera, piedra, tu lápiz, una mesa.</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>✅ Tiene forma <strong>DEFINIDA</strong> (no cambia de forma solo)</li>
                    <li>✅ Tiene volumen <strong>CONSTANTE</strong> (ocupa el mismo espacio)</li>
                    <li>❌ <strong>NO fluye</strong> (no se escurre)</li>
                    <li>❌ <strong>NO se comprime</strong> fácilmente</li>
                </ul>
                <p><em>💡 Piensa: Un cubo de hielo en un vaso mantiene su forma de cubo.</em></p>
            </div>
            
            <div style="background:rgba(0,188,212,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>💧 ESTADO LÍQUIDO</h4>
                <p><strong>Ejemplos:</strong> Agua, jugo, leche, aceite.</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>❌ Tiene forma <strong>INDEFINIDA</strong> (toma la forma del recipiente)</li>
                    <li>✅ Tiene volumen <strong>CONSTANTE</strong> (1 litro de agua siempre es 1 litro)</li>
                    <li>✅ <strong>SÍ fluye</strong> (se escurre, se puede verter)</li>
                    <li>❌ <strong>NO se comprime</strong> fácilmente</li>
                </ul>
                <p><em>💡 Piensa: Si pones agua en un vaso cuadrado, el agua toma forma cuadrada. Si la pones en una botella, toma forma de botella.</em></p>
            </div>
            
            <div style="background:rgba(156,39,176,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>💨 ESTADO GASEOSO</h4>
                <p><strong>Ejemplos:</strong> Aire, vapor de agua, el gas de un globo.</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>❌ Tiene forma <strong>INDEFINIDA</strong> (ocupa todo el espacio disponible)</li>
                    <li>❌ Tiene volumen <strong>VARIABLE</strong> (puede expandirse o comprimirse)</li>
                    <li>✅ <strong>SÍ fluye</strong></li>
                    <li>✅ <strong>SÍ se comprime</strong> (puedes apretar un globo)</li>
                </ul>
                <p><em>💡 Piensa: El aire dentro de un globo se puede apretar. Si sueltas el globo, el aire se escapa y se expande por toda la habitación.</em></p>
            </div>
            
            <h4>📊 Resumen comparativo:</h4>
            <table style="width:100%;border-collapse:collapse;margin:15px 0;">
                <tr style="background:var(--bg-panel);">
                    <th style="padding:10px;border:1px solid var(--border-light);"></th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Forma</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Volumen</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Fluye</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Se comprime</th>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">🧊 Sólido</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Definida</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Constante</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">No</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">No</td>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">💧 Líquido</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Indefinida</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Constante</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Sí</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">No</td>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">💨 Gas</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Indefinida</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Variable</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Sí</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Sí</td>
                </tr>
            </table>
        `,
        preguntas: [
            {
                texto: "¿Qué característica tienen los líquidos que los sólidos NO tienen?",
                opciones: [
                    "Ocupan espacio",
                    "Pueden fluir y tomar la forma del recipiente",
                    "Tienen masa",
                    "Son de colores"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Los líquidos pueden FLUIR, es decir, escurrirse y tomar la forma del recipiente donde los pongas. Los sólidos mantienen su forma fija."
            },
            {
                texto: "Si aprietas un globo inflado, ¿qué pasa con el aire de adentro?",
                opciones: [
                    "Desaparece",
                    "Se comprime (ocupa menos espacio)",
                    "Se convierte en agua",
                    "No pasa nada"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! Los gases se pueden comprimir, es decir, ocupar menos espacio cuando los aprietas. Por eso puedes apretar un globo y sentir que el aire de adentro se aprieta."
            },
            {
                texto: "Pones 1 litro de agua en una botella y luego lo pasas a una olla. ¿Cuánta agua hay en la olla?",
                opciones: [
                    "Medio litro",
                    "1 litro (la misma cantidad)",
                    "2 litros",
                    "Depende de la forma de la olla"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los líquidos tienen volumen CONSTANTE. Aunque cambien de forma según el recipiente, la cantidad de líquido sigue siendo la misma: 1 litro."
            }
        ]
    },
    
    // =========================================
    // OA15: CAPAS DE LA TIERRA
    // =========================================
    "cie_oa15_c1": {
        oa: "OA15",
        titulo: "Las capas de la Tierra",
        tipo: "contenido",
        proposito: "Hoy descubriremos que la Tierra por dentro tiene capas, como una cebolla: corteza, manto y núcleo.",
        contenido: `
            <h3>🌍 La Tierra por dentro: ¡Como una cebolla!</h3>
            
            <p>Si pudieras cortar la Tierra por la mitad (¡que no se puede!), verías que tiene varias capas, como una cebolla o un huevo duro.</p>
            
            <div style="background:rgba(121,85,72,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🥚 LA CORTEZA (La cáscara del huevo)</h4>
                <p><strong>¿Qué es?</strong> La capa más externa y delgada. ¡Es donde vivimos!</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>🪨 Es <strong>SÓLIDA y RÍGIDA</strong> (dura)</li>
                    <li>🌡️ Es la capa más <strong>FRÍA</strong></li>
                    <li>📏 Es muy <strong>DELGADA</strong> comparada con las otras capas (como la cáscara de un huevo)</li>
                    <li>🏔️ Forma los continentes y el fondo del océano</li>
                </ul>
                <p><em>💡 Piensa: La corteza es como la cáscara de un huevo duro. Es la parte que tocas.</em></p>
            </div>
            
            <div style="background:rgba(255,152,0,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🧱 EL MANTO (La clara del huevo)</h4>
                <p><strong>¿Qué es?</strong> La capa del medio, la más gruesa.</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>🔥 Es muy <strong>CALIENTE</strong> (entre 1.000 y 3.000 °C)</li>
                    <li>🫠 Es parcialmente <strong>LÍQUIDO</strong> (como caramelo derretido muy espeso)</li>
                    <li>🔄 Las rocas se <strong>MUEVEN muy lentamente</strong> (como un líquido muy viscoso)</li>
                    <li>📏 Es la capa más <strong>GRUESA</strong></li>
                </ul>
                <p><em>💡 Piensa: El manto es como miel caliente muy espesa. Se mueve, pero muuuy lento.</em></p>
            </div>
            
            <div style="background:rgba(244,67,54,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🔥 EL NÚCLEO (La yema del huevo)</h4>
                <p><strong>¿Qué es?</strong> El centro de la Tierra.</p>
                <p><strong>Características:</strong></p>
                <ul>
                    <li>🌡️ Es <strong>MUY CALIENTE</strong> (más de 5.000 °C, ¡como el Sol!)</li>
                    <li>🔩 Está hecho principalmente de <strong>hierro y níquel</strong></li>
                    <li>Tiene dos partes:
                        <ul>
                            <li><strong>Núcleo externo:</strong> Líquido (hierro derretido)</li>
                            <li><strong>Núcleo interno:</strong> Sólido (el hierro está tan apretado que es sólido aunque esté muy caliente)</li>
                        </ul>
                    </li>
                </ul>
                <p><em>💡 Piensa: El núcleo es como una bola de metal súper caliente en el centro de la Tierra.</em></p>
            </div>
            
            <h4>📊 Resumen:</h4>
            <table style="width:100%;border-collapse:collapse;margin:15px 0;">
                <tr style="background:var(--bg-panel);">
                    <th style="padding:10px;border:1px solid var(--border-light);">Capa</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Posición</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Estado</th>
                    <th style="padding:10px;border:1px solid var(--border-light);">Temperatura</th>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">🥚 Corteza</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Exterior (superficie)</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Sólida, rígida</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">La más fría</td>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">🧱 Manto</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Medio (la más gruesa)</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Semi-líquido</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Muy caliente</td>
                </tr>
                <tr>
                    <td style="padding:10px;border:1px solid var(--border-light);">🔥 Núcleo</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Centro (interior)</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">Ext: líquido / Int: sólido</td>
                    <td style="padding:10px;border:1px solid var(--border-light);">La más caliente (+5000°C)</td>
                </tr>
            </table>
        `,
        preguntas: [
            {
                texto: "¿Cuál es la capa de la Tierra donde vivimos?",
                opciones: ["El núcleo", "El manto", "La corteza", "El centro"],
                correcta: 2,
                retroalimentacion: "¡Correcto! Vivimos en la corteza, que es la capa más externa de la Tierra. Es sólida, rígida y la más fría."
            },
            {
                texto: "¿Cuál es la capa más CALIENTE de la Tierra?",
                opciones: ["La corteza", "El manto", "El núcleo", "Todas tienen la misma temperatura"],
                correcta: 2,
                retroalimentacion: "¡Exacto! El núcleo es la capa más caliente, con temperaturas de más de 5.000°C. ¡Es casi tan caliente como la superficie del Sol!"
            },
            {
                texto: "¿Cómo es el manto de la Tierra?",
                opciones: [
                    "Completamente sólido y frío",
                    "Muy caliente y parcialmente líquido (viscoso)",
                    "Hecho solo de agua",
                    "La capa más delgada"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! El manto es muy caliente y es parcialmente líquido, como caramelo derretido muy espeso. Las rocas se mueven muy lentamente en él."
            }
        ]
    },
    
    // =========================================
    // OA16: PLACAS TECTÓNICAS, sismos y volcanes
    // =========================================
    "cie_oa16_c1": {
        oa: "OA16",
        titulo: "Placas tectónicas, sismos y volcanes",
        tipo: "contenido",
        proposito: "Hoy entenderemos por qué Chile tiene tantos terremotos y volcanes: las placas tectónicas que se mueven bajo nuestros pies.",
        contenido: `
            <h3>🌋 ¿Por qué tiembla la Tierra?</h3>
            
            <p>¿Has sentido alguna vez un temblor? Chile es uno de los países con más sismos del mundo. ¡Vamos a entender por qué!</p>
            
            <div style="background:rgba(33,150,243,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🧩 PLACAS TECTÓNICAS: La corteza está dividida</h4>
                <p>La corteza terrestre no es una capa entera. Está dividida en grandes pedazos llamados <strong>placas tectónicas</strong>, como un rompecabezas gigante.</p>
                <ul>
                    <li>🌍 Hay unas 15 placas grandes en todo el planeta</li>
                    <li>🔄 Las placas <strong>flotan sobre el manto</strong> (que es semi-líquido)</li>
                    <li>🐢 Se <strong>mueven muy lento</strong> (centímetros por año)</li>
                    <li>🇨🇱 Chile está sobre la placa Sudamericana, que choca con la placa de Nazca (bajo el océano Pacífico)</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,152,0,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🏔️ ¿Qué pasa cuando las placas se mueven?</h4>
                <p>Cuando dos placas se encuentran, pueden pasar tres cosas:</p>
                <ul>
                    <li>🔄 <strong>Se separan:</strong> Sale magma y se forma nuevo suelo (en el fondo del mar)</li>
                    <li>💥 <strong>Chocan:</strong> Una placa se mete debajo de la otra (subducción). ¡Esto causa terremotos y volcanes!</li>
                    <li>↔️ <strong>Se rozan:</strong> Se deslizan una al lado de la otra</li>
                </ul>
            </div>
            
            <div style="background:rgba(244,67,54,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>📳 LOS SISMOS (Terremotos y temblores)</h4>
                <p><strong>¿Por qué ocurren?</strong></p>
                <ul>
                    <li>Las placas se mueven y rozan entre sí</li>
                    <li>Se acumula mucha energía (como cuando aprietas una regla contra la mesa)</li>
                    <li>Cuando la energía se libera de golpe... ¡TIEMBLA!</li>
                </ul>
                <p><strong>Partes de un sismo:</strong></p>
                <ul>
                    <li>🎯 <strong>Hipocentro:</strong> El lugar bajo tierra donde empieza el sismo</li>
                    <li>📍 <strong>Epicentro:</strong> El punto en la superficie justo arriba del hipocentro</li>
                </ul>
            </div>
            
            <div style="background:rgba(255,87,34,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌋 LOS VOLCANES</h4>
                <p><strong>¿Cómo se forman?</strong></p>
                <ul>
                    <li>Donde las placas chocan, una se hunde bajo la otra</li>
                    <li>El calor del interior derrite las rocas, formando <strong>magma</strong></li>
                    <li>El magma sube por grietas en la corteza</li>
                    <li>Cuando sale a la superficie, ¡es una erupción volcánica!</li>
                    <li>El magma que sale se llama <strong>lava</strong></li>
                </ul>
            </div>
            
            <div style="background:rgba(0,188,212,0.15);padding:20px;border-radius:15px;margin:20px 0;">
                <h4>🌊 LOS TSUNAMIS</h4>
                <p><strong>¿Cómo se producen?</strong></p>
                <ul>
                    <li>Un sismo muy fuerte ocurre bajo el mar</li>
                    <li>El movimiento del fondo marino empuja el agua</li>
                    <li>Se forma una ola gigante que viaja hacia la costa</li>
                    <li>¡Por eso hay que evacuar hacia lugares altos después de un terremoto en la costa!</li>
                </ul>
            </div>
            
            <p><strong>💡 Por eso Chile tiene tantos terremotos y volcanes:</strong> Estamos justo donde chocan la placa de Nazca y la placa Sudamericana. ¡La Cordillera de los Andes se formó por esos choques!</p>
        `,
        preguntas: [
            {
                texto: "¿Por qué ocurren los sismos?",
                opciones: [
                    "Por la lluvia",
                    "Por el movimiento y choque de las placas tectónicas",
                    "Por el viento fuerte",
                    "Por los volcanes solamente"
                ],
                correcta: 1,
                retroalimentacion: "¡Correcto! Los sismos ocurren porque las placas tectónicas se mueven y chocan entre sí. Cuando se libera la energía acumulada, sentimos el temblor."
            },
            {
                texto: "¿Qué es el epicentro de un sismo?",
                opciones: [
                    "El lugar bajo tierra donde empieza el sismo",
                    "El punto en la superficie justo arriba de donde empezó el sismo",
                    "El volcán más cercano",
                    "El lugar donde termina el sismo"
                ],
                correcta: 1,
                retroalimentacion: "¡Exacto! El epicentro es el punto en la superficie de la Tierra que está justo arriba del hipocentro (donde realmente comenzó el sismo bajo tierra)."
            },
            {
                texto: "¿Cómo se forma un volcán?",
                opciones: [
                    "Por la lluvia",
                    "Cuando las placas chocan, el magma sube y sale por grietas en la corteza",
                    "Por los ríos",
                    "Por el viento"
                ],
                correcta: 1,
                retroalimentacion: "¡Muy bien! Los volcanes se forman donde las placas chocan. El calor derrite las rocas formando magma, que sube y puede salir a la superficie como lava."
            }
        ]
    }
};

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.CLASES_CIENCIAS = CLASES_CIENCIAS;
}
