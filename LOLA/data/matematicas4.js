/* ==========================================
   LOLA - Clases de Matemáticas 4° Básico
   30 clases cortas y dinámicas
   Adaptadas para TEA y discalculia
   ========================================== */

const CLASES_MATEMATICAS = {

    // ═══════════════════════════════════════════════════════════════
    // OA1: NÚMEROS HASTA 10.000 (4 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA1_M1_conociendo_miles": {
        oa: "OA1",
        titulo: "Conociendo los miles",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy conoceremos los números de 4 dígitos. ¡Taylor tiene miles de fans en Chile!",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Los miles</h3>
                <p><strong>1.000</strong> = mil = 10 grupos de 100</p>
                <p>Es como tener 10 bolsitas con 100 stickers cada una.</p>
            </div>
            
            <div class="tabla-valor">
                <h4>📊 Tabla de valor posicional:</h4>
                <table class="valor-posicional">
                    <tr>
                        <th style="background:#e74c3c;color:white;">Miles</th>
                        <th style="background:#f39c12;color:white;">Centenas</th>
                        <th style="background:#27ae60;color:white;">Decenas</th>
                        <th style="background:#3498db;color:white;">Unidades</th>
                    </tr>
                    <tr style="font-size:1.5em;font-weight:bold;">
                        <td style="color:#e74c3c;">2</td>
                        <td style="color:#f39c12;">3</td>
                        <td style="color:#27ae60;">4</td>
                        <td style="color:#3498db;">6</td>
                    </tr>
                </table>
                <p><strong>2.346</strong> = 2 mil + 3 centenas + 4 decenas + 6 unidades</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor tiene 3.500 fans esperando:</h4>
                <p>= <span style="color:#e74c3c;">3</span> mil + <span style="color:#f39c12;">5</span> centenas</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuántos grupos de 100 forman 1.000?",
                indicador: "Componer números hasta 10.000",
                opciones: [
                    { letra: "A", texto: "10 grupos", correcta: true },
                    { letra: "B", texto: "100 grupos", correcta: false },
                    { letra: "C", texto: "5 grupos", correcta: false }
                ],
                explicacion: "1.000 = 10 grupos de 100. Como 10 bolsitas de 100 stickers."
            },
            {
                texto: "En 4.725, ¿cuánto vale el 4?",
                indicador: "Valor posicional",
                opciones: [
                    { letra: "A", texto: "4.000", correcta: true },
                    { letra: "B", texto: "400", correcta: false },
                    { letra: "C", texto: "4", correcta: false }
                ],
                explicacion: "El 4 está en los miles, así que vale 4.000."
            },
            {
                texto: "¿Cómo se lee 6.089?",
                indicador: "Leer números",
                opciones: [
                    { letra: "A", texto: "Seis mil ochenta y nueve", correcta: true },
                    { letra: "B", texto: "Seiscientos ochenta y nueve", correcta: false },
                    { letra: "C", texto: "Sesenta mil ochenta y nueve", correcta: false }
                ],
                explicacion: "6.089 = seis mil ochenta y nueve."
            }
        ]
    },
    
    "OA1_M2_leer_escribir": {
        oa: "OA1",
        titulo: "Leer y escribir miles",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy practicaremos leer y escribir números hasta 10.000.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Escribir números</h3>
                <p>Recuerda: primero los miles, luego el resto.</p>
            </div>
            
            <div class="ejemplos">
                <h4>📝 Ejemplos:</h4>
                <ul>
                    <li><strong>Tres mil doscientos</strong> → 3.200</li>
                    <li><strong>Cinco mil cuarenta y uno</strong> → 5.041</li>
                    <li><strong>Ocho mil novecientos</strong> → 8.900</li>
                </ul>
            </div>
            
            <div class="atencion">
                <h4>⚠️ Cuidado con los ceros:</h4>
                <p><strong>Siete mil cinco</strong> → 7.005 (¡no 7.500!)</p>
                <p>El cero "guarda el lugar" de centenas y decenas.</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 El álbum "1989" de Taylor:</h4>
                <p>Se lee: <strong>mil novecientos ochenta y nueve</strong></p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cómo se escribe 'cuatro mil ochenta'?",
                indicador: "Escribir números",
                opciones: [
                    { letra: "A", texto: "4.080", correcta: true },
                    { letra: "B", texto: "4.800", correcta: false },
                    { letra: "C", texto: "480", correcta: false }
                ],
                explicacion: "Cuatro mil = 4.000, ochenta = 80. Total: 4.080"
            },
            {
                texto: "¿Cómo se escribe 'nueve mil tres'?",
                indicador: "Escribir con ceros",
                opciones: [
                    { letra: "A", texto: "9.003", correcta: true },
                    { letra: "B", texto: "9.300", correcta: false },
                    { letra: "C", texto: "9.030", correcta: false }
                ],
                explicacion: "Nueve mil = 9.000, tres = 3. Los ceros van en centenas y decenas: 9.003"
            },
            {
                texto: "¿Cómo se lee 7.050?",
                indicador: "Leer números",
                opciones: [
                    { letra: "A", texto: "Siete mil cincuenta", correcta: true },
                    { letra: "B", texto: "Setenta mil cincuenta", correcta: false },
                    { letra: "C", texto: "Siete mil quinientos", correcta: false }
                ],
                explicacion: "7.050 = siete mil cincuenta (el 0 en centenas no se lee)."
            }
        ]
    },
    
    "OA1_M3_comparar": {
        oa: "OA1",
        titulo: "Comparar números grandes",
        leccion: 3,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos a comparar: ¿cuál número es mayor?",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 ¿Cómo comparar?</h3>
                <p><strong>Regla 1:</strong> Más dígitos = número mayor</p>
                <p>1.300 > 958 (4 dígitos vs 3 dígitos)</p>
            </div>
            
            <div class="regla2">
                <h4>📏 Misma cantidad de dígitos:</h4>
                <p>Compara de izquierda a derecha.</p>
                <p><strong>4.950</strong> vs <strong>5.190</strong></p>
                <p>Miles: 4 < 5, entonces 4.950 < 5.190</p>
            </div>
            
            <div class="simbolos">
                <h4>🔣 Símbolos:</h4>
                <ul>
                    <li><strong>></strong> mayor que (el cocodrilo come al grande)</li>
                    <li><strong><</strong> menor que</li>
                    <li><strong>=</strong> igual</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 "Shake It Off" tiene 3.200 millones de vistas.</h4>
                <h4>"Blank Space" tiene 2.900 millones.</h4>
                <p>3.200 > 2.900 (3 > 2 en los miles)</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuál es mayor: 7.170 o 798?",
                indicador: "Comparar por cantidad de dígitos",
                opciones: [
                    { letra: "A", texto: "7.170", correcta: true },
                    { letra: "B", texto: "798", correcta: false },
                    { letra: "C", texto: "Son iguales", correcta: false }
                ],
                explicacion: "7.170 tiene 4 dígitos, 798 tiene 3. Más dígitos = mayor."
            },
            {
                texto: "¿Qué símbolo va? 9.456 ___ 9.473",
                indicador: "Comparar mismo dígitos",
                opciones: [
                    { letra: "A", texto: "<", correcta: true },
                    { letra: "B", texto: ">", correcta: false },
                    { letra: "C", texto: "=", correcta: false }
                ],
                explicacion: "Mismos miles (9), mismas centenas (4), pero 5 decenas < 7 decenas."
            },
            {
                texto: "Ordena de menor a mayor: 4.300, 8.400, 6.000",
                indicador: "Ordenar números",
                opciones: [
                    { letra: "A", texto: "4.300, 6.000, 8.400", correcta: true },
                    { letra: "B", texto: "8.400, 6.000, 4.300", correcta: false },
                    { letra: "C", texto: "6.000, 4.300, 8.400", correcta: false }
                ],
                explicacion: "Comparamos miles: 4 < 6 < 8."
            }
        ]
    },
    
    "OA1_M4_descomponer": {
        oa: "OA1",
        titulo: "Descomponer números",
        leccion: 4,
        personaje: "Taylor Swift",
        proposito: "Hoy desarmaremos números en sus partes, como un LEGO.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Descomponer = separar en partes</h3>
                <p><strong>5.790</strong> = 5.000 + 700 + 90</p>
            </div>
            
            <div class="visual">
                <h4>🔢 Por colores:</h4>
                <p><span style="color:#e74c3c;font-weight:bold;">5</span>.<span style="color:#f39c12;font-weight:bold;">7</span><span style="color:#27ae60;font-weight:bold;">9</span><span style="color:#3498db;font-weight:bold;">0</span></p>
                <p>= <span style="color:#e74c3c;">5.000</span> + <span style="color:#f39c12;">700</span> + <span style="color:#27ae60;">90</span> + <span style="color:#3498db;">0</span></p>
            </div>
            
            <div class="otras-formas">
                <h4>🎨 Otras formas válidas:</h4>
                <ul>
                    <li>5.790 = 5.000 + 790</li>
                    <li>5.790 = 5.700 + 90</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor tiene 3.089 fotos de gatos:</h4>
                <p>3.089 = 3.000 + 80 + 9</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuál es la descomposición de 7.400?",
                indicador: "Descomponer números",
                opciones: [
                    { letra: "A", texto: "7.000 + 400", correcta: true },
                    { letra: "B", texto: "7.000 + 40", correcta: false },
                    { letra: "C", texto: "700 + 400", correcta: false }
                ],
                explicacion: "7 está en miles (7.000), 4 está en centenas (400)."
            },
            {
                texto: "¿Qué número es 4.000 + 500 + 20 + 3?",
                indicador: "Componer números",
                opciones: [
                    { letra: "A", texto: "4.523", correcta: true },
                    { letra: "B", texto: "4.253", correcta: false },
                    { letra: "C", texto: "45.023", correcta: false }
                ],
                explicacion: "4 mil + 5 centenas + 2 decenas + 3 = 4.523"
            },
            {
                texto: "En 9.056, ¿cuánto vale el 5?",
                indicador: "Valor posicional",
                opciones: [
                    { letra: "A", texto: "50", correcta: true },
                    { letra: "B", texto: "500", correcta: false },
                    { letra: "C", texto: "5", correcta: false }
                ],
                explicacion: "El 5 está en las decenas, vale 50."
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA3: ADICIÓN Y SUSTRACCIÓN (4 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA3_M1_sumar_sin_canje": {
        oa: "OA3",
        titulo: "Sumar sin canje",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy sumaremos números de 3 dígitos, paso a paso.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Suma en columna</h3>
                <p>Escribimos uno debajo del otro, alineados a la derecha.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Sumemos 215 + 143:</h4>
                <pre class="suma-visual">
    2 1 5
  + 1 4 3
  ───────
    3 5 8</pre>
                <p>Unidades: 5+3=8</p>
                <p>Decenas: 1+4=5</p>
                <p>Centenas: 2+1=3</p>
            </div>
            
            <div class="regla">
                <h4>💡 Regla de oro:</h4>
                <p>Siempre empezamos por la <strong>derecha</strong> (unidades).</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 234 + 152?",
                indicador: "Sumar sin canje",
                opciones: [
                    { letra: "A", texto: "386", correcta: true },
                    { letra: "B", texto: "376", correcta: false },
                    { letra: "C", texto: "486", correcta: false }
                ],
                explicacion: "4+2=6, 3+5=8, 2+1=3. Resultado: 386"
            },
            {
                texto: "¿Cuánto es 421 + 356?",
                indicador: "Sumar sin canje",
                opciones: [
                    { letra: "A", texto: "777", correcta: true },
                    { letra: "B", texto: "767", correcta: false },
                    { letra: "C", texto: "877", correcta: false }
                ],
                explicacion: "1+6=7, 2+5=7, 4+3=7. Resultado: 777"
            },
            {
                texto: "¿Cuánto es 302 + 405?",
                indicador: "Sumar con ceros",
                opciones: [
                    { letra: "A", texto: "707", correcta: true },
                    { letra: "B", texto: "307", correcta: false },
                    { letra: "C", texto: "712", correcta: false }
                ],
                explicacion: "2+5=7, 0+0=0, 3+4=7. Resultado: 707"
            }
        ]
    },
    
    "OA3_M2_sumar_con_canje": {
        oa: "OA3",
        titulo: "Sumar con canje",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos qué hacer cuando la suma da más de 9.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 ¿Qué es el canje?</h3>
                <p>Cuando la suma da 10 o más, "llevamos" 1 a la siguiente columna.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Sumemos 248 + 187:</h4>
                <pre class="suma-visual">
      <span style="color:#888;">1 1</span>    ← llevamos
    2 4 8
  + 1 8 7
  ───────
    4 3 5</pre>
                <ul>
                    <li>8+7=15 → escribo 5, llevo 1</li>
                    <li>4+8+1=13 → escribo 3, llevo 1</li>
                    <li>2+1+1=4</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 129 + 197 entradas vendidas:</h4>
                <p>= 326 entradas en total</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 145 + 438?",
                indicador: "Sumar con canje",
                opciones: [
                    { letra: "A", texto: "583", correcta: true },
                    { letra: "B", texto: "573", correcta: false },
                    { letra: "C", texto: "483", correcta: false }
                ],
                explicacion: "5+8=13 (llevo 1), 4+3+1=8, 1+4=5. Total: 583"
            },
            {
                texto: "¿Cuánto es 367 + 258?",
                indicador: "Sumar con doble canje",
                opciones: [
                    { letra: "A", texto: "625", correcta: true },
                    { letra: "B", texto: "525", correcta: false },
                    { letra: "C", texto: "615", correcta: false }
                ],
                explicacion: "7+8=15, 6+5+1=12, 3+2+1=6. Total: 625"
            },
            {
                texto: "Ema hizo 185 aros y Sami 246. ¿Cuántos en total?",
                indicador: "Problema de suma",
                opciones: [
                    { letra: "A", texto: "431 aros", correcta: true },
                    { letra: "B", texto: "421 aros", correcta: false },
                    { letra: "C", texto: "331 aros", correcta: false }
                ],
                explicacion: "185 + 246 = 431"
            }
        ]
    },
    
    "OA3_M3_restar_sin_canje": {
        oa: "OA3",
        titulo: "Restar sin canje",
        leccion: 3,
        personaje: "Taylor Swift",
        proposito: "Hoy restaremos números cuando no necesitamos pedir prestado.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Resta en columna</h3>
                <p>Igual que la suma: alineamos y empezamos por la derecha.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Restemos 768 - 534:</h4>
                <pre class="resta-visual">
    7 6 8
  - 5 3 4
  ───────
    2 3 4</pre>
                <p>8-4=4, 6-3=3, 7-5=2</p>
            </div>
            
            <div class="verificar">
                <h4>✔️ Verificar:</h4>
                <p>234 + 534 = 768 ✓</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 879 - 412?",
                indicador: "Restar sin canje",
                opciones: [
                    { letra: "A", texto: "467", correcta: true },
                    { letra: "B", texto: "457", correcta: false },
                    { letra: "C", texto: "367", correcta: false }
                ],
                explicacion: "9-2=7, 7-1=6, 8-4=4. Total: 467"
            },
            {
                texto: "¿Cuánto es 985 - 643?",
                indicador: "Restar sin canje",
                opciones: [
                    { letra: "A", texto: "342", correcta: true },
                    { letra: "B", texto: "352", correcta: false },
                    { letra: "C", texto: "442", correcta: false }
                ],
                explicacion: "5-3=2, 8-4=4, 9-6=3. Total: 342"
            },
            {
                texto: "Hay 568 libros. Se prestan 325. ¿Cuántos quedan?",
                indicador: "Problema de resta",
                opciones: [
                    { letra: "A", texto: "243 libros", correcta: true },
                    { letra: "B", texto: "233 libros", correcta: false },
                    { letra: "C", texto: "893 libros", correcta: false }
                ],
                explicacion: "568 - 325 = 243"
            }
        ]
    },
    
    "OA3_M4_restar_con_canje": {
        oa: "OA3",
        titulo: "Restar con canje",
        leccion: 4,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos a pedir prestado cuando el de arriba es menor.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Pedir prestado</h3>
                <p>Si el dígito de arriba es menor, pedimos 1 de la izquierda.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Restemos 425 - 286:</h4>
                <pre class="resta-visual">
      <span style="color:#888;">3 11 15</span>
      <del>4</del>  <del>2</del>  5
    - 2   8  6
    ───────────
      1   3  9</pre>
                <ul>
                    <li>5-6: no puedo, pido → 15-6=9</li>
                    <li>1-8: no puedo, pido → 11-8=3</li>
                    <li>3-2=1</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Tenía $500, gasté $163:</h4>
                <p>500 - 163 = $337 de vuelto</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 532 - 185?",
                indicador: "Restar con canje",
                opciones: [
                    { letra: "A", texto: "347", correcta: true },
                    { letra: "B", texto: "357", correcta: false },
                    { letra: "C", texto: "447", correcta: false }
                ],
                explicacion: "12-5=7, 2-8 (pido)→12-8=4, 4-1=3. Total: 347"
            },
            {
                texto: "¿Cuánto es 800 - 356?",
                indicador: "Restar con ceros",
                opciones: [
                    { letra: "A", texto: "444", correcta: true },
                    { letra: "B", texto: "544", correcta: false },
                    { letra: "C", texto: "454", correcta: false }
                ],
                explicacion: "Pedimos en cadena: 800 → 7-9-10. Luego restamos."
            },
            {
                texto: "Había 605 estudiantes, 298 salieron. ¿Cuántos quedan?",
                indicador: "Problema con canje",
                opciones: [
                    { letra: "A", texto: "307", correcta: true },
                    { letra: "B", texto: "317", correcta: false },
                    { letra: "C", texto: "903", correcta: false }
                ],
                explicacion: "605 - 298 = 307"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA5: MULTIPLICACIÓN (4 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA5_M1_multiplicar_por_10": {
        oa: "OA5",
        titulo: "Multiplicar por 10, 100, 1000",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy descubriremos el truco más fácil: multiplicar por 10.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 El truco mágico</h3>
                <p>Multiplicar por 10 = agregar un <strong>0</strong> al final</p>
            </div>
            
            <div class="ejemplos">
                <h4>✨ Ejemplos:</h4>
                <ul>
                    <li>7 × 10 = 7<span style="color:red;">0</span></li>
                    <li>7 × 100 = 7<span style="color:red;">00</span></li>
                    <li>7 × 1.000 = 7.<span style="color:red;">000</span></li>
                </ul>
            </div>
            
            <div class="practica">
                <h4>📝 ¿Cuántos ceros agrego?</h4>
                <p>× 10 → 1 cero</p>
                <p>× 100 → 2 ceros</p>
                <p>× 1.000 → 3 ceros</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor vende 45 poleras × 10 tiendas:</h4>
                <p>45 × 10 = 450 poleras</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 8 × 100?",
                indicador: "Multiplicar por 100",
                opciones: [
                    { letra: "A", texto: "800", correcta: true },
                    { letra: "B", texto: "80", correcta: false },
                    { letra: "C", texto: "8.000", correcta: false }
                ],
                explicacion: "8 × 100 = 800 (agrego 2 ceros)"
            },
            {
                texto: "¿Cuánto es 15 × 10?",
                indicador: "Multiplicar por 10",
                opciones: [
                    { letra: "A", texto: "150", correcta: true },
                    { letra: "B", texto: "1.500", correcta: false },
                    { letra: "C", texto: "25", correcta: false }
                ],
                explicacion: "15 × 10 = 150 (agrego 1 cero)"
            },
            {
                texto: "¿Cuánto es 3 × 1.000?",
                indicador: "Multiplicar por 1.000",
                opciones: [
                    { letra: "A", texto: "3.000", correcta: true },
                    { letra: "B", texto: "300", correcta: false },
                    { letra: "C", texto: "30", correcta: false }
                ],
                explicacion: "3 × 1.000 = 3.000 (agrego 3 ceros)"
            }
        ]
    },
    
    "OA5_M2_multiplicar_decenas": {
        oa: "OA5",
        titulo: "Multiplicar por decenas",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy multiplicaremos por números como 20, 30, 40...",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 El truco de las decenas</h3>
                <p>Multiplica sin el cero, luego agrega el cero.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Ejemplo: 6 × 70</h4>
                <p>Paso 1: 6 × 7 = 42</p>
                <p>Paso 2: Agrego el 0 → <strong>420</strong></p>
            </div>
            
            <div class="mas-ejemplos">
                <h4>✨ Más ejemplos:</h4>
                <ul>
                    <li>5 × 40 = 5×4=20, +0 → <strong>200</strong></li>
                    <li>8 × 30 = 8×3=24, +0 → <strong>240</strong></li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 4 gatos × 30 gramos de comida:</h4>
                <p>4 × 30 = 120 gramos</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 7 × 50?",
                indicador: "Multiplicar por decenas",
                opciones: [
                    { letra: "A", texto: "350", correcta: true },
                    { letra: "B", texto: "35", correcta: false },
                    { letra: "C", texto: "3.500", correcta: false }
                ],
                explicacion: "7×5=35, agrego 0 → 350"
            },
            {
                texto: "¿Cuánto es 9 × 60?",
                indicador: "Multiplicar por decenas",
                opciones: [
                    { letra: "A", texto: "540", correcta: true },
                    { letra: "B", texto: "54", correcta: false },
                    { letra: "C", texto: "450", correcta: false }
                ],
                explicacion: "9×6=54, agrego 0 → 540"
            },
            {
                texto: "Cada caja tiene 40 lápices. Si hay 5 cajas, ¿cuántos lápices?",
                indicador: "Problema multiplicación",
                opciones: [
                    { letra: "A", texto: "200 lápices", correcta: true },
                    { letra: "B", texto: "45 lápices", correcta: false },
                    { letra: "C", texto: "20 lápices", correcta: false }
                ],
                explicacion: "5 × 40 = 200"
            }
        ]
    },
    
    "OA5_M3_algoritmo_2x1": {
        oa: "OA5",
        titulo: "Multiplicar 2 dígitos × 1 dígito",
        leccion: 3,
        personaje: "Taylor Swift",
        proposito: "Hoy usaremos el algoritmo para multiplicar números de 2 dígitos.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 El algoritmo</h3>
                <p>Multiplicamos dígito por dígito, de derecha a izquierda.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Multipliquemos 23 × 4:</h4>
                <pre class="mult-visual">
      <span style="color:#888;">1</span>
    2 3
  ×   4
  ─────
    9 2</pre>
                <p>4×3=12 → escribo 2, llevo 1</p>
                <p>4×2=8, +1=9</p>
            </div>
            
            <div class="otro">
                <h4>📝 Otro ejemplo: 56 × 7</h4>
                <pre class="mult-visual">
      <span style="color:#888;">4</span>
    5 6
  ×   7
  ─────
  3 9 2</pre>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 34 × 2?",
                indicador: "Multiplicar 2×1",
                opciones: [
                    { letra: "A", texto: "68", correcta: true },
                    { letra: "B", texto: "36", correcta: false },
                    { letra: "C", texto: "64", correcta: false }
                ],
                explicacion: "2×4=8, 2×3=6. Total: 68"
            },
            {
                texto: "¿Cuánto es 47 × 5?",
                indicador: "Multiplicar con canje",
                opciones: [
                    { letra: "A", texto: "235", correcta: true },
                    { letra: "B", texto: "225", correcta: false },
                    { letra: "C", texto: "245", correcta: false }
                ],
                explicacion: "5×7=35 (llevo 3), 5×4=20+3=23. Total: 235"
            },
            {
                texto: "Cada bus lleva 45 pasajeros. ¿Cuántos llevan 6 buses?",
                indicador: "Problema",
                opciones: [
                    { letra: "A", texto: "270 pasajeros", correcta: true },
                    { letra: "B", texto: "51 pasajeros", correcta: false },
                    { letra: "C", texto: "240 pasajeros", correcta: false }
                ],
                explicacion: "45 × 6 = 270"
            }
        ]
    },
    
    "OA5_M4_algoritmo_3x1": {
        oa: "OA5",
        titulo: "Multiplicar 3 dígitos × 1 dígito",
        leccion: 4,
        personaje: "Taylor Swift",
        proposito: "Hoy multiplicaremos números de 3 dígitos.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Igual proceso, más dígitos</h3>
                <p>De derecha a izquierda, un dígito a la vez.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Multipliquemos 156 × 3:</h4>
                <pre class="mult-visual">
      <span style="color:#888;">1 1</span>
    1 5 6
  ×     3
  ───────
    4 6 8</pre>
                <p>3×6=18 → escribo 8, llevo 1</p>
                <p>3×5=15+1=16 → escribo 6, llevo 1</p>
                <p>3×1=3+1=4</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Intro de 125 segundos × 3 veces:</h4>
                <p>125 × 3 = 375 segundos</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 123 × 3?",
                indicador: "Multiplicar 3×1",
                opciones: [
                    { letra: "A", texto: "369", correcta: true },
                    { letra: "B", texto: "359", correcta: false },
                    { letra: "C", texto: "126", correcta: false }
                ],
                explicacion: "3×3=9, 3×2=6, 3×1=3. Total: 369"
            },
            {
                texto: "¿Cuánto es 245 × 4?",
                indicador: "Con canjes",
                opciones: [
                    { letra: "A", texto: "980", correcta: true },
                    { letra: "B", texto: "880", correcta: false },
                    { letra: "C", texto: "1.080", correcta: false }
                ],
                explicacion: "4×5=20, 4×4=16+2=18, 4×2=8+1=9. Total: 980"
            },
            {
                texto: "¿Cuánto es 203 × 5?",
                indicador: "Con cero intermedio",
                opciones: [
                    { letra: "A", texto: "1.015", correcta: true },
                    { letra: "B", texto: "1.005", correcta: false },
                    { letra: "C", texto: "1.150", correcta: false }
                ],
                explicacion: "5×3=15, 5×0=0+1=1, 5×2=10. Total: 1.015"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA6: DIVISIÓN (4 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA6_M1_concepto_division": {
        oa: "OA6",
        titulo: "¿Qué es dividir?",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos qué significa dividir: repartir en partes iguales.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Dividir = repartir igual</h3>
                <p>12 caramelos entre 4 niños = 3 cada uno</p>
                <p>12 ÷ 4 = 3</p>
            </div>
            
            <div class="relacion">
                <h4>🔗 Relación con multiplicación:</h4>
                <p>Si 4 × 3 = 12, entonces:</p>
                <ul>
                    <li>12 ÷ 4 = 3</li>
                    <li>12 ÷ 3 = 4</li>
                </ul>
            </div>
            
            <div class="vocabulario">
                <h4>📚 Palabras importantes:</h4>
                <p>12 ÷ 4 = 3</p>
                <p><strong>dividendo</strong> ÷ <strong>divisor</strong> = <strong>cociente</strong></p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor reparte 24 fotos en 6 páginas:</h4>
                <p>24 ÷ 6 = 4 fotos por página</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "15 stickers entre 3 amigos. ¿Cuántos cada uno?",
                indicador: "Concepto de división",
                opciones: [
                    { letra: "A", texto: "5 stickers", correcta: true },
                    { letra: "B", texto: "3 stickers", correcta: false },
                    { letra: "C", texto: "12 stickers", correcta: false }
                ],
                explicacion: "15 ÷ 3 = 5. Piensa: 3 × 5 = 15"
            },
            {
                texto: "¿Cuánto es 36 ÷ 6?",
                indicador: "División básica",
                opciones: [
                    { letra: "A", texto: "6", correcta: true },
                    { letra: "B", texto: "5", correcta: false },
                    { letra: "C", texto: "30", correcta: false }
                ],
                explicacion: "6 × 6 = 36, entonces 36 ÷ 6 = 6"
            },
            {
                texto: "Si 8 × 7 = 56, ¿cuánto es 56 ÷ 8?",
                indicador: "Relación con multiplicación",
                opciones: [
                    { letra: "A", texto: "7", correcta: true },
                    { letra: "B", texto: "8", correcta: false },
                    { letra: "C", texto: "48", correcta: false }
                ],
                explicacion: "Son operaciones inversas: 56 ÷ 8 = 7"
            }
        ]
    },
    
    "OA6_M2_division_exacta": {
        oa: "OA6",
        titulo: "División exacta",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy dividiremos cuando el reparto es exacto, sin sobras.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 División exacta</h3>
                <p>Cuando no sobra nada, es división exacta.</p>
                <p>20 ÷ 4 = 5 (exacto, no sobra)</p>
            </div>
            
            <div class="tablas">
                <h4>📊 Usa las tablas:</h4>
                <p>Para 42 ÷ 7, pregúntate: ¿7 × cuánto = 42?</p>
                <p>7 × 6 = 42, entonces 42 ÷ 7 = 6</p>
            </div>
            
            <div class="practica">
                <h4>📝 Ejemplos:</h4>
                <ul>
                    <li>72 ÷ 8 = 9 (porque 8 × 9 = 72)</li>
                    <li>45 ÷ 5 = 9 (porque 5 × 9 = 45)</li>
                    <li>63 ÷ 9 = 7 (porque 9 × 7 = 63)</li>
                </ul>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 72 ÷ 9?",
                indicador: "División exacta",
                opciones: [
                    { letra: "A", texto: "8", correcta: true },
                    { letra: "B", texto: "7", correcta: false },
                    { letra: "C", texto: "9", correcta: false }
                ],
                explicacion: "9 × 8 = 72, entonces 72 ÷ 9 = 8"
            },
            {
                texto: "¿Cuánto es 56 ÷ 7?",
                indicador: "División exacta",
                opciones: [
                    { letra: "A", texto: "8", correcta: true },
                    { letra: "B", texto: "7", correcta: false },
                    { letra: "C", texto: "49", correcta: false }
                ],
                explicacion: "7 × 8 = 56"
            },
            {
                texto: "64 estudiantes en 8 grupos iguales. ¿Cuántos por grupo?",
                indicador: "Problema",
                opciones: [
                    { letra: "A", texto: "8 estudiantes", correcta: true },
                    { letra: "B", texto: "56 estudiantes", correcta: false },
                    { letra: "C", texto: "72 estudiantes", correcta: false }
                ],
                explicacion: "64 ÷ 8 = 8"
            }
        ]
    },
    
    "OA6_M3_division_con_resto": {
        oa: "OA6",
        titulo: "División con resto",
        leccion: 3,
        personaje: "Taylor Swift",
        proposito: "Hoy veremos qué pasa cuando no alcanza a repartir exacto.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 El resto</h3>
                <p>Lo que sobra después de repartir se llama <strong>resto</strong>.</p>
            </div>
            
            <div class="ejemplo">
                <h4>🍎 13 manzanas entre 4 niños:</h4>
                <p>4 × 3 = 12 (le damos 3 a cada uno)</p>
                <p>13 - 12 = 1 (sobra 1)</p>
                <p>13 ÷ 4 = <strong>3 resto 1</strong></p>
            </div>
            
            <div class="regla">
                <h4>⚠️ Regla importante:</h4>
                <p>El resto siempre es <strong>menor que el divisor</strong>.</p>
                <p>Si divides entre 4, el resto puede ser 0, 1, 2 o 3.</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 22 fotos en álbumes de 5:</h4>
                <p>22 ÷ 5 = 4 resto 2</p>
                <p>(4 álbumes llenos, sobran 2 fotos)</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 17 ÷ 5?",
                indicador: "División con resto",
                opciones: [
                    { letra: "A", texto: "3 resto 2", correcta: true },
                    { letra: "B", texto: "3 resto 3", correcta: false },
                    { letra: "C", texto: "4 resto 2", correcta: false }
                ],
                explicacion: "5 × 3 = 15, resto = 17-15 = 2"
            },
            {
                texto: "¿Cuánto es 29 ÷ 4?",
                indicador: "División con resto",
                opciones: [
                    { letra: "A", texto: "7 resto 1", correcta: true },
                    { letra: "B", texto: "7 resto 2", correcta: false },
                    { letra: "C", texto: "6 resto 5", correcta: false }
                ],
                explicacion: "4 × 7 = 28, resto = 29-28 = 1"
            },
            {
                texto: "Si 63 ÷ 8 = 7 resto ?, ¿cuánto es el resto?",
                indicador: "Calcular resto",
                opciones: [
                    { letra: "A", texto: "7", correcta: true },
                    { letra: "B", texto: "8", correcta: false },
                    { letra: "C", texto: "1", correcta: false }
                ],
                explicacion: "8 × 7 = 56, resto = 63-56 = 7"
            }
        ]
    },
    
    "OA6_M4_division_2_digitos": {
        oa: "OA6",
        titulo: "Dividir números de 2 dígitos",
        leccion: 4,
        personaje: "Taylor Swift",
        proposito: "Hoy dividiremos números más grandes usando el algoritmo.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 El algoritmo de división</h3>
                <p>Vamos dígito por dígito, de izquierda a derecha.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Dividamos 84 ÷ 4:</h4>
                <pre class="division-visual">
      21
    ┌────
  4 │ 84
    - 8   (4×2)
    ────
      04
    -  4  (4×1)
    ────
       0</pre>
                <p>Resultado: <strong>21</strong></p>
            </div>
            
            <div class="verificar">
                <h4>✔️ Verificar:</h4>
                <p>4 × 21 = 84 ✓</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 96 ÷ 4?",
                indicador: "División 2 dígitos",
                opciones: [
                    { letra: "A", texto: "24", correcta: true },
                    { letra: "B", texto: "23", correcta: false },
                    { letra: "C", texto: "22", correcta: false }
                ],
                explicacion: "9÷4=2 resto 1, bajo 6→16÷4=4. Total: 24"
            },
            {
                texto: "¿Cuánto es 75 ÷ 5?",
                indicador: "División exacta",
                opciones: [
                    { letra: "A", texto: "15", correcta: true },
                    { letra: "B", texto: "14", correcta: false },
                    { letra: "C", texto: "16", correcta: false }
                ],
                explicacion: "7÷5=1 resto 2, bajo 5→25÷5=5. Total: 15"
            },
            {
                texto: "85 libros en 5 estantes iguales. ¿Cuántos por estante?",
                indicador: "Problema",
                opciones: [
                    { letra: "A", texto: "17 libros", correcta: true },
                    { letra: "B", texto: "80 libros", correcta: false },
                    { letra: "C", texto: "16 libros", correcta: false }
                ],
                explicacion: "85 ÷ 5 = 17"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA7: PROBLEMAS CON DINERO (2 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA7_M1_sumar_restar_dinero": {
        oa: "OA7",
        titulo: "Sumar y restar dinero",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy calcularemos totales y vueltos con dinero chileno.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Operaciones con dinero</h3>
                <p><strong>Total</strong> = SUMA de precios</p>
                <p><strong>Vuelto</strong> = lo que pagas - precio</p>
            </div>
            
            <div class="ejemplo-suma">
                <h4>🛒 Calcular total:</h4>
                <p>Lápiz $350 + Cuaderno $890</p>
                <p>Total: $350 + $890 = <strong>$1.240</strong></p>
            </div>
            
            <div class="ejemplo-resta">
                <h4>💰 Calcular vuelto:</h4>
                <p>Pagas $2.000, gastaste $1.240</p>
                <p>Vuelto: $2.000 - $1.240 = <strong>$760</strong></p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Polera Taylor $8.990 + pulsera $2.500:</h4>
                <p>Total: $11.490</p>
                <p>Con $15.000, vuelto: $3.510</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Libro $4.500 + marcador $1.200. ¿Total?",
                indicador: "Sumar dinero",
                opciones: [
                    { letra: "A", texto: "$5.700", correcta: true },
                    { letra: "B", texto: "$5.600", correcta: false },
                    { letra: "C", texto: "$3.300", correcta: false }
                ],
                explicacion: "$4.500 + $1.200 = $5.700"
            },
            {
                texto: "Pagas $10.000, cuesta $7.350. ¿Vuelto?",
                indicador: "Calcular vuelto",
                opciones: [
                    { letra: "A", texto: "$2.650", correcta: true },
                    { letra: "B", texto: "$3.650", correcta: false },
                    { letra: "C", texto: "$17.350", correcta: false }
                ],
                explicacion: "$10.000 - $7.350 = $2.650"
            },
            {
                texto: "Tengo $5.000. Gasto $1.890 y $2.340. ¿Cuánto me queda?",
                indicador: "Operaciones combinadas",
                opciones: [
                    { letra: "A", texto: "$770", correcta: true },
                    { letra: "B", texto: "$4.230", correcta: false },
                    { letra: "C", texto: "$870", correcta: false }
                ],
                explicacion: "$1.890 + $2.340 = $4.230. Vuelto: $5.000 - $4.230 = $770"
            }
        ]
    },
    
    "OA7_M2_multiplicar_dividir_dinero": {
        oa: "OA7",
        titulo: "Multiplicar y dividir dinero",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy calcularemos precios de varios productos y repartos de dinero.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Cuándo multiplicar:</h3>
                <p>Cuando compras <strong>varios iguales</strong>.</p>
                <p>5 helados × $450 = $2.250</p>
            </div>
            
            <div class="concepto2">
                <h3>🎯 Cuándo dividir:</h3>
                <p>Cuando <strong>repartes</strong> en partes iguales.</p>
                <p>$2.400 entre 4 amigos = $600 cada uno</p>
            </div>
            
            <div class="pistas">
                <h4>💡 Pistas para elegir:</h4>
                <ul>
                    <li>"cada uno cuesta" + "compro varios" → ×</li>
                    <li>"repartir", "entre", "cada uno paga" → ÷</li>
                </ul>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Un jugo cuesta $380. Compro 5. ¿Cuánto pago?",
                indicador: "Multiplicar dinero",
                opciones: [
                    { letra: "A", texto: "$1.900", correcta: true },
                    { letra: "B", texto: "$385", correcta: false },
                    { letra: "C", texto: "$1.800", correcta: false }
                ],
                explicacion: "$380 × 5 = $1.900"
            },
            {
                texto: "3 amigos juntan $900 para un regalo. ¿Cuánto pone cada uno?",
                indicador: "Dividir dinero",
                opciones: [
                    { letra: "A", texto: "$300", correcta: true },
                    { letra: "B", texto: "$600", correcta: false },
                    { letra: "C", texto: "$2.700", correcta: false }
                ],
                explicacion: "$900 ÷ 3 = $300"
            },
            {
                texto: "4 empanadas a $650 cada una. ¿Total?",
                indicador: "Multiplicar dinero",
                opciones: [
                    { letra: "A", texto: "$2.600", correcta: true },
                    { letra: "B", texto: "$654", correcta: false },
                    { letra: "C", texto: "$2.400", correcta: false }
                ],
                explicacion: "$650 × 4 = $2.600"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA8: FRACCIONES (4 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA8_M1_que_son_fracciones": {
        oa: "OA8",
        titulo: "¿Qué son las fracciones?",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy conoceremos las fracciones: partes de un todo.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Fracción = parte de algo entero</h3>
                <p>Como un pedazo de pizza o medio chocolate.</p>
            </div>
            
            <div class="partes">
                <h4>📊 Las partes:</h4>
                <div style="font-size:2em;text-align:center;">
                    <div>3</div>
                    <div style="border-top:3px solid black;width:50px;margin:auto;">4</div>
                </div>
                <p><strong>Numerador (arriba):</strong> partes que TOMO</p>
                <p><strong>Denominador (abajo):</strong> partes TOTALES</p>
                <p>3/4 = "tres cuartos"</p>
            </div>
            
            <div class="visual">
                <h4>🍕 Pizza en 4 partes:</h4>
                <p>🍕🍕🍕○ = 3/4 (tres de cuatro)</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Álbum con 13 canciones, escuchaste 5:</h4>
                <p>Escuchaste <strong>5/13</strong> del álbum</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "En 3/5, ¿qué representa el 5?",
                indicador: "Partes de fracción",
                opciones: [
                    { letra: "A", texto: "Las partes totales", correcta: true },
                    { letra: "B", texto: "Las partes que tomo", correcta: false },
                    { letra: "C", texto: "El resultado", correcta: false }
                ],
                explicacion: "El denominador (5) dice en cuántas partes dividí."
            },
            {
                texto: "Chocolate de 8 partes, como 3. ¿Qué fracción comí?",
                indicador: "Escribir fracciones",
                opciones: [
                    { letra: "A", texto: "3/8", correcta: true },
                    { letra: "B", texto: "8/3", correcta: false },
                    { letra: "C", texto: "5/8", correcta: false }
                ],
                explicacion: "Comí 3 de 8 partes = 3/8"
            },
            {
                texto: "¿Cuánto vale 4/4?",
                indicador: "Fracción igual a 1",
                opciones: [
                    { letra: "A", texto: "1 (un entero)", correcta: true },
                    { letra: "B", texto: "4", correcta: false },
                    { letra: "C", texto: "0", correcta: false }
                ],
                explicacion: "Si tomo todas las partes, tengo el entero: 4/4 = 1"
            }
        ]
    },
    
    "OA8_M2_fracciones_comunes": {
        oa: "OA8",
        titulo: "Fracciones que debes conocer",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos las fracciones más usadas.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Fracciones importantes:</h3>
                <ul>
                    <li><strong>1/2</strong> = un medio = la mitad</li>
                    <li><strong>1/3</strong> = un tercio</li>
                    <li><strong>1/4</strong> = un cuarto</li>
                    <li><strong>3/4</strong> = tres cuartos</li>
                </ul>
            </div>
            
            <div class="visual">
                <h4>📊 Visualización:</h4>
                <p>1/2: [████████░░░░░░░░] (50%)</p>
                <p>1/4: [████░░░░░░░░░░░░] (25%)</p>
                <p>3/4: [████████████░░░░] (75%)</p>
            </div>
            
            <div class="denominadores">
                <h4>📚 Denominadores del temario:</h4>
                <p>2, 3, 4, 5, 6, 8, 10, 12, 100</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Media hora de concierto:</h4>
                <p>1/2 hora = 30 minutos</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuál es la mitad de algo?",
                indicador: "Fracciones comunes",
                opciones: [
                    { letra: "A", texto: "1/2", correcta: true },
                    { letra: "B", texto: "2/1", correcta: false },
                    { letra: "C", texto: "1/4", correcta: false }
                ],
                explicacion: "1/2 = un medio = la mitad"
            },
            {
                texto: "Si una pizza se divide en 3 y comes 1, ¿cuánto comiste?",
                indicador: "Un tercio",
                opciones: [
                    { letra: "A", texto: "1/3", correcta: true },
                    { letra: "B", texto: "3/1", correcta: false },
                    { letra: "C", texto: "2/3", correcta: false }
                ],
                explicacion: "1 de 3 partes = 1/3 (un tercio)"
            },
            {
                texto: "¿Cuánto es 3/4 de una hora (60 minutos)?",
                indicador: "Aplicar fracción",
                opciones: [
                    { letra: "A", texto: "45 minutos", correcta: true },
                    { letra: "B", texto: "30 minutos", correcta: false },
                    { letra: "C", texto: "15 minutos", correcta: false }
                ],
                explicacion: "60 ÷ 4 = 15, luego 15 × 3 = 45 minutos"
            }
        ]
    },
    
    "OA8_M3_comparar_fracciones": {
        oa: "OA8",
        titulo: "Comparar fracciones",
        leccion: 3,
        personaje: "Taylor Swift",
        proposito: "Hoy veremos cuál fracción es mayor o menor.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Mismo denominador:</h3>
                <p>Mayor numerador = fracción mayor</p>
                <p>3/5 < 4/5 (porque 3 < 4)</p>
            </div>
            
            <div class="concepto2">
                <h3>🎯 Mismo numerador:</h3>
                <p>Menor denominador = fracción mayor</p>
                <p>1/2 > 1/4 (porque 2 < 4)</p>
            </div>
            
            <div class="explicacion">
                <h4>💡 ¿Por qué?</h4>
                <p>Si partes algo en más pedazos, cada pedazo es más chico.</p>
                <p>1/2 de pizza es más grande que 1/4 de pizza.</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 En un concierto:</h4>
                <p>3/4 cantaron vs 2/4 cantaron</p>
                <p>3/4 > 2/4 (más fans cantaron)</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuál es mayor: 5/8 o 3/8?",
                indicador: "Mismo denominador",
                opciones: [
                    { letra: "A", texto: "5/8", correcta: true },
                    { letra: "B", texto: "3/8", correcta: false },
                    { letra: "C", texto: "Son iguales", correcta: false }
                ],
                explicacion: "Mismo denominador: 5 > 3, entonces 5/8 > 3/8"
            },
            {
                texto: "¿Cuál es mayor: 1/3 o 1/6?",
                indicador: "Mismo numerador",
                opciones: [
                    { letra: "A", texto: "1/3", correcta: true },
                    { letra: "B", texto: "1/6", correcta: false },
                    { letra: "C", texto: "Son iguales", correcta: false }
                ],
                explicacion: "Mismo numerador: 3 < 6, entonces 1/3 > 1/6"
            },
            {
                texto: "Ordena de menor a mayor: 1/5, 4/5, 2/5",
                indicador: "Ordenar fracciones",
                opciones: [
                    { letra: "A", texto: "1/5, 2/5, 4/5", correcta: true },
                    { letra: "B", texto: "4/5, 2/5, 1/5", correcta: false },
                    { letra: "C", texto: "2/5, 1/5, 4/5", correcta: false }
                ],
                explicacion: "Mismo denominador, ordeno numeradores: 1 < 2 < 4"
            }
        ]
    },
    
    "OA8_M4_fraccion_de_cantidad": {
        oa: "OA8",
        titulo: "Calcular fracción de una cantidad",
        leccion: 4,
        personaje: "Taylor Swift",
        proposito: "Hoy calcularemos fracciones de números, como 1/4 de 20.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Pasos:</h3>
                <ol>
                    <li>Divide por el denominador</li>
                    <li>Multiplica por el numerador</li>
                </ol>
            </div>
            
            <div class="ejemplo">
                <h4>📝 ¿Cuánto es 3/4 de 20?</h4>
                <p>Paso 1: 20 ÷ 4 = 5</p>
                <p>Paso 2: 5 × 3 = <strong>15</strong></p>
            </div>
            
            <div class="otro">
                <h4>📝 ¿Cuánto es 2/5 de 30?</h4>
                <p>30 ÷ 5 = 6</p>
                <p>6 × 2 = <strong>12</strong></p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor tiene 12 guitarras, 3/4 son acústicas:</h4>
                <p>12 ÷ 4 = 3, luego 3 × 3 = 9 guitarras acústicas</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 1/4 de 20?",
                indicador: "Fracción de cantidad",
                opciones: [
                    { letra: "A", texto: "5", correcta: true },
                    { letra: "B", texto: "4", correcta: false },
                    { letra: "C", texto: "16", correcta: false }
                ],
                explicacion: "20 ÷ 4 = 5"
            },
            {
                texto: "¿Cuánto es 2/3 de 15?",
                indicador: "Fracción de cantidad",
                opciones: [
                    { letra: "A", texto: "10", correcta: true },
                    { letra: "B", texto: "5", correcta: false },
                    { letra: "C", texto: "12", correcta: false }
                ],
                explicacion: "15 ÷ 3 = 5, luego 5 × 2 = 10"
            },
            {
                texto: "En 24 estudiantes, 3/4 son niñas. ¿Cuántas niñas hay?",
                indicador: "Problema",
                opciones: [
                    { letra: "A", texto: "18 niñas", correcta: true },
                    { letra: "B", texto: "6 niñas", correcta: false },
                    { letra: "C", texto: "12 niñas", correcta: false }
                ],
                explicacion: "24 ÷ 4 = 6, luego 6 × 3 = 18"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA9: SUMA Y RESTA DE FRACCIONES (1 clase)
    // ═══════════════════════════════════════════════════════════════
    
    "OA9_M1_sumar_restar_fracciones": {
        oa: "OA9",
        titulo: "Sumar y restar fracciones",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy sumaremos y restaremos fracciones con el mismo denominador.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Regla simple:</h3>
                <p>Mismo denominador → suma o resta solo los numeradores.</p>
                <p>El denominador queda igual.</p>
            </div>
            
            <div class="ejemplo-suma">
                <h4>➕ Suma: 2/5 + 1/5</h4>
                <p>[██○○○] + [█○○○○] = [███○○]</p>
                <p>2/5 + 1/5 = <strong>3/5</strong></p>
            </div>
            
            <div class="ejemplo-resta">
                <h4>➖ Resta: 5/8 - 2/8</h4>
                <p>5/8 - 2/8 = <strong>3/8</strong></p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor comió 2/6 de pizza, su gato 1/6:</h4>
                <p>Juntos: 2/6 + 1/6 = 3/6 = 1/2</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuánto es 3/8 + 2/8?",
                indicador: "Sumar fracciones",
                opciones: [
                    { letra: "A", texto: "5/8", correcta: true },
                    { letra: "B", texto: "5/16", correcta: false },
                    { letra: "C", texto: "1/8", correcta: false }
                ],
                explicacion: "3+2=5, denominador queda 8: 5/8"
            },
            {
                texto: "¿Cuánto es 7/10 - 3/10?",
                indicador: "Restar fracciones",
                opciones: [
                    { letra: "A", texto: "4/10", correcta: true },
                    { letra: "B", texto: "4/0", correcta: false },
                    { letra: "C", texto: "10/10", correcta: false }
                ],
                explicacion: "7-3=4, denominador queda 10: 4/10"
            },
            {
                texto: "Juan comió 2/6 de pastel, María 3/6. ¿Cuánto comieron juntos?",
                indicador: "Problema",
                opciones: [
                    { letra: "A", texto: "5/6", correcta: true },
                    { letra: "B", texto: "5/12", correcta: false },
                    { letra: "C", texto: "1/6", correcta: false }
                ],
                explicacion: "2/6 + 3/6 = 5/6"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA13: PATRONES (2 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA13_M1_patrones_suma": {
        oa: "OA13",
        titulo: "Patrones de suma",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy descubriremos patrones donde siempre se suma lo mismo.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Patrón = regla que se repite</h3>
                <p>Si descubres la regla, sabes qué sigue.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Secuencia: 2, 5, 8, 11, 14, ___</h4>
                <p>Diferencia: 5-2=3, 8-5=3, 11-8=3...</p>
                <p>Regla: <strong>sumar 3</strong></p>
                <p>Siguiente: 14 + 3 = <strong>17</strong></p>
            </div>
            
            <div class="estrategia">
                <h4>💡 Estrategia:</h4>
                <p>Resta números vecinos para encontrar la diferencia.</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Fans en conciertos: 100, 150, 200, 250...</h4>
                <p>Regla: +50 cada vez</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Qué sigue en 4, 7, 10, 13, ___?",
                indicador: "Patrón +3",
                opciones: [
                    { letra: "A", texto: "16", correcta: true },
                    { letra: "B", texto: "15", correcta: false },
                    { letra: "C", texto: "14", correcta: false }
                ],
                explicacion: "Regla: +3. Entonces 13 + 3 = 16"
            },
            {
                texto: "¿Cuál es la regla en 5, 10, 15, 20, 25?",
                indicador: "Identificar regla",
                opciones: [
                    { letra: "A", texto: "Sumar 5", correcta: true },
                    { letra: "B", texto: "Sumar 10", correcta: false },
                    { letra: "C", texto: "Multiplicar por 2", correcta: false }
                ],
                explicacion: "10-5=5, 15-10=5... Regla: +5"
            },
            {
                texto: "¿Qué falta? 3, 6, ___, 12, 15",
                indicador: "Elemento faltante",
                opciones: [
                    { letra: "A", texto: "9", correcta: true },
                    { letra: "B", texto: "8", correcta: false },
                    { letra: "C", texto: "10", correcta: false }
                ],
                explicacion: "Regla: +3. Entonces 6 + 3 = 9"
            }
        ]
    },
    
    "OA13_M2_patrones_tablas": {
        oa: "OA13",
        titulo: "Patrones en tablas",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy encontraremos patrones en tablas de entrada y salida.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Tablas de entrada-salida</h3>
                <p>Una regla transforma la entrada en salida.</p>
            </div>
            
            <div class="ejemplo">
                <h4>📊 Ejemplo:</h4>
                <table>
                    <tr><th>Entrada</th><td>1</td><td>2</td><td>3</td><td>4</td></tr>
                    <tr><th>Salida</th><td>4</td><td>8</td><td>12</td><td>?</td></tr>
                </table>
                <p>Regla: <strong>× 4</strong></p>
                <p>4 × 4 = <strong>16</strong></p>
            </div>
            
            <div class="encontrar-error">
                <h4>🔍 Encontrar errores:</h4>
                <p>5, 10, 15, <span style="color:red;">25</span>, 30</p>
                <p>Error: debería ser 20 (regla +5)</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Entrada: 1,2,3,4 → Salida: 3,6,9,? ¿Cuál es la salida para 4?",
                indicador: "Patrón en tabla",
                opciones: [
                    { letra: "A", texto: "12", correcta: true },
                    { letra: "B", texto: "10", correcta: false },
                    { letra: "C", texto: "13", correcta: false }
                ],
                explicacion: "Regla: ×3. Entonces 4 × 3 = 12"
            },
            {
                texto: "¿Cuál es el error? 2, 4, 6, 9, 10",
                indicador: "Encontrar error",
                opciones: [
                    { letra: "A", texto: "El 9 debería ser 8", correcta: true },
                    { letra: "B", texto: "El 10 debería ser 12", correcta: false },
                    { letra: "C", texto: "No hay error", correcta: false }
                ],
                explicacion: "Regla +2: 2,4,6,8,10. El 9 es error."
            },
            {
                texto: "Entrada: 5,10,15 → Salida: 1,2,3. ¿Cuál es la regla?",
                indicador: "Descubrir regla",
                opciones: [
                    { letra: "A", texto: "Dividir por 5", correcta: true },
                    { letra: "B", texto: "Restar 4", correcta: false },
                    { letra: "C", texto: "Multiplicar por 5", correcta: false }
                ],
                explicacion: "5÷5=1, 10÷5=2, 15÷5=3. Regla: ÷5"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA14: ECUACIONES E INECUACIONES (2 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA14_M1_ecuaciones": {
        oa: "OA14",
        titulo: "Ecuaciones con balanza",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy resolveremos ecuaciones pensando en una balanza equilibrada.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Ecuación = balanza equilibrada</h3>
                <p>Lo de un lado pesa igual que lo del otro.</p>
            </div>
            
            <div class="ejemplo">
                <h4>⚖️ Ejemplo: x + 2 = 5</h4>
                <p>La balanza: [x + 2] = [5]</p>
                <p>¿Qué número + 2 da 5?</p>
                <p>x = 5 - 2 = <strong>3</strong></p>
            </div>
            
            <div class="verificar">
                <h4>✔️ Verificar:</h4>
                <p>3 + 2 = 5 ✓ ¡Correcto!</p>
            </div>
            
            <div class="regla">
                <h4>💡 Truco:</h4>
                <p>Para despejar x, haz la operación inversa:</p>
                <ul>
                    <li>Si suma → resta</li>
                    <li>Si resta → suma</li>
                </ul>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Si x + 4 = 9, ¿cuánto vale x?",
                indicador: "Ecuación de suma",
                opciones: [
                    { letra: "A", texto: "5", correcta: true },
                    { letra: "B", texto: "13", correcta: false },
                    { letra: "C", texto: "4", correcta: false }
                ],
                explicacion: "x = 9 - 4 = 5. Verificación: 5 + 4 = 9 ✓"
            },
            {
                texto: "Si x - 3 = 7, ¿cuánto vale x?",
                indicador: "Ecuación de resta",
                opciones: [
                    { letra: "A", texto: "10", correcta: true },
                    { letra: "B", texto: "4", correcta: false },
                    { letra: "C", texto: "21", correcta: false }
                ],
                explicacion: "x = 7 + 3 = 10. Verificación: 10 - 3 = 7 ✓"
            },
            {
                texto: "Si 6 + x = 14, ¿cuánto vale x?",
                indicador: "Ecuación",
                opciones: [
                    { letra: "A", texto: "8", correcta: true },
                    { letra: "B", texto: "20", correcta: false },
                    { letra: "C", texto: "6", correcta: false }
                ],
                explicacion: "x = 14 - 6 = 8"
            }
        ]
    },
    
    "OA14_M2_inecuaciones": {
        oa: "OA14",
        titulo: "Inecuaciones",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy veremos cuando un lado pesa MÁS o MENOS que el otro.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Inecuación = balanza desequilibrada</h3>
                <p>Un lado es mayor o menor que el otro.</p>
            </div>
            
            <div class="simbolos">
                <h4>🔣 Símbolos:</h4>
                <ul>
                    <li><strong>x < 5</strong> → x es menor que 5</li>
                    <li><strong>x > 3</strong> → x es mayor que 3</li>
                </ul>
            </div>
            
            <div class="ejemplo">
                <h4>📝 Ejemplo: x + 2 < 7</h4>
                <p>¿Qué números + 2 dan menos que 7?</p>
                <p>x < 5 (puede ser 0, 1, 2, 3 o 4)</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor tiene menos de 10 gatos:</h4>
                <p>gatos < 10 (puede ser 1, 2, 3... hasta 9)</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Si x + 3 < 8, ¿cuál podría ser x?",
                indicador: "Inecuación",
                opciones: [
                    { letra: "A", texto: "4", correcta: true },
                    { letra: "B", texto: "5", correcta: false },
                    { letra: "C", texto: "6", correcta: false }
                ],
                explicacion: "x < 5, entonces x puede ser 4, 3, 2, 1, 0..."
            },
            {
                texto: "Si x > 6, ¿cuál NO puede ser x?",
                indicador: "Entender inecuación",
                opciones: [
                    { letra: "A", texto: "5", correcta: true },
                    { letra: "B", texto: "7", correcta: false },
                    { letra: "C", texto: "10", correcta: false }
                ],
                explicacion: "x > 6 significa x debe ser mayor que 6. 5 no es mayor."
            },
            {
                texto: "¿Qué significa x < 10?",
                indicador: "Interpretar",
                opciones: [
                    { letra: "A", texto: "x es menor que 10", correcta: true },
                    { letra: "B", texto: "x es mayor que 10", correcta: false },
                    { letra: "C", texto: "x es igual a 10", correcta: false }
                ],
                explicacion: "< significa 'menor que'"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA17: SIMETRÍA (1 clase)
    // ═══════════════════════════════════════════════════════════════
    
    "OA17_M1_simetria": {
        oa: "OA17",
        titulo: "Figuras simétricas",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy descubriremos la simetría: cuando algo es igual de los dos lados.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Simetría = espejo</h3>
                <p>Si doblas por la mitad, los dos lados son iguales.</p>
            </div>
            
            <div class="ejemplos">
                <h4>🦋 Ejemplos simétricos:</h4>
                <ul>
                    <li>Mariposa 🦋</li>
                    <li>Corazón ❤️</li>
                    <li>Cara humana 👤</li>
                    <li>Letra A, H, M, T, V, W, X, Y</li>
                </ul>
            </div>
            
            <div class="linea">
                <h4>📏 Línea de simetría:</h4>
                <p>Es la línea por donde doblas.</p>
                <p>Algunas figuras tienen más de una:</p>
                <ul>
                    <li>Cuadrado: 4 líneas</li>
                    <li>Rectángulo: 2 líneas</li>
                    <li>Círculo: infinitas</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 La guitarra de Taylor:</h4>
                <p>¡Es simétrica! Tiene 1 línea de simetría vertical.</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuál figura es simétrica?",
                indicador: "Identificar simetría",
                opciones: [
                    { letra: "A", texto: "Mariposa", correcta: true },
                    { letra: "B", texto: "Número 6", correcta: false },
                    { letra: "C", texto: "Letra P", correcta: false }
                ],
                explicacion: "La mariposa es igual de los dos lados."
            },
            {
                texto: "¿Cuántas líneas de simetría tiene un cuadrado?",
                indicador: "Líneas de simetría",
                opciones: [
                    { letra: "A", texto: "4", correcta: true },
                    { letra: "B", texto: "2", correcta: false },
                    { letra: "C", texto: "1", correcta: false }
                ],
                explicacion: "Cuadrado: 2 líneas por las mitades + 2 diagonales = 4"
            },
            {
                texto: "¿La letra B es simétrica?",
                indicador: "Identificar",
                opciones: [
                    { letra: "A", texto: "Sí, horizontalmente", correcta: true },
                    { letra: "B", texto: "No", correcta: false },
                    { letra: "C", texto: "Sí, verticalmente", correcta: false }
                ],
                explicacion: "La B tiene simetría horizontal (línea por el medio)."
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA18: TRANSFORMACIONES (1 clase)
    // ═══════════════════════════════════════════════════════════════
    
    "OA18_M1_transformaciones": {
        oa: "OA18",
        titulo: "Mover figuras",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy moveremos figuras de tres formas: trasladar, reflejar y rotar.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Tres movimientos:</h3>
            </div>
            
            <div class="trasladar">
                <h4>➡️ Trasladar (deslizar):</h4>
                <p>Mover sin girar ni voltear.</p>
                <p>Como deslizar una ficha en el tablero.</p>
            </div>
            
            <div class="reflejar">
                <h4>🪞 Reflejar (espejo):</h4>
                <p>Voltear como si se mirara en un espejo.</p>
                <p>La figura queda al revés.</p>
            </div>
            
            <div class="rotar">
                <h4>🔄 Rotar (girar):</h4>
                <p>Girar alrededor de un punto.</p>
                <p>Como las manecillas del reloj.</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor en el escenario:</h4>
                <p>Camina = traslada</p>
                <p>Se mira al espejo = refleja</p>
                <p>Da una vuelta = rota</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Mover una figura sin girarla se llama:",
                indicador: "Trasladar",
                opciones: [
                    { letra: "A", texto: "Trasladar", correcta: true },
                    { letra: "B", texto: "Rotar", correcta: false },
                    { letra: "C", texto: "Reflejar", correcta: false }
                ],
                explicacion: "Trasladar = deslizar sin girar"
            },
            {
                texto: "Ver una figura como en un espejo se llama:",
                indicador: "Reflejar",
                opciones: [
                    { letra: "A", texto: "Reflejar", correcta: true },
                    { letra: "B", texto: "Trasladar", correcta: false },
                    { letra: "C", texto: "Rotar", correcta: false }
                ],
                explicacion: "Reflejar = efecto espejo"
            },
            {
                texto: "Girar una figura como las agujas del reloj se llama:",
                indicador: "Rotar",
                opciones: [
                    { letra: "A", texto: "Rotar", correcta: true },
                    { letra: "B", texto: "Trasladar", correcta: false },
                    { letra: "C", texto: "Reflejar", correcta: false }
                ],
                explicacion: "Rotar = girar alrededor de un punto"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA22: LONGITUD (2 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA22_M1_medir_longitud": {
        oa: "OA22",
        titulo: "Medir longitud",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy mediremos cosas usando metros y centímetros.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Unidades de longitud:</h3>
                <ul>
                    <li><strong>Metro (m)</strong> = cosas grandes</li>
                    <li><strong>Centímetro (cm)</strong> = cosas pequeñas</li>
                </ul>
            </div>
            
            <div class="relacion">
                <h4>📏 Relación:</h4>
                <p><strong>1 metro = 100 centímetros</strong></p>
            </div>
            
            <div class="ejemplos">
                <h4>📐 Ejemplos:</h4>
                <ul>
                    <li>Lápiz: 15 cm</li>
                    <li>Mesa: 1 m 20 cm</li>
                    <li>Cancha de fútbol: 100 m</li>
                </ul>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Taylor mide 1 m 80 cm:</h4>
                <p>= 180 cm</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuántos centímetros tiene 1 metro?",
                indicador: "Equivalencia",
                opciones: [
                    { letra: "A", texto: "100 cm", correcta: true },
                    { letra: "B", texto: "10 cm", correcta: false },
                    { letra: "C", texto: "1.000 cm", correcta: false }
                ],
                explicacion: "1 m = 100 cm"
            },
            {
                texto: "¿Qué unidad usarías para medir un lápiz?",
                indicador: "Elegir unidad",
                opciones: [
                    { letra: "A", texto: "Centímetros", correcta: true },
                    { letra: "B", texto: "Metros", correcta: false },
                    { letra: "C", texto: "Kilómetros", correcta: false }
                ],
                explicacion: "El lápiz es pequeño, usamos cm."
            },
            {
                texto: "¿Cuántos cm son 3 metros?",
                indicador: "Convertir",
                opciones: [
                    { letra: "A", texto: "300 cm", correcta: true },
                    { letra: "B", texto: "30 cm", correcta: false },
                    { letra: "C", texto: "3.000 cm", correcta: false }
                ],
                explicacion: "3 × 100 = 300 cm"
            }
        ]
    },
    
    "OA22_M2_convertir_longitud": {
        oa: "OA22",
        titulo: "Convertir medidas",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy convertiremos entre metros y centímetros.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Conversiones:</h3>
                <p><strong>m → cm:</strong> multiplica × 100</p>
                <p><strong>cm → m:</strong> divide ÷ 100</p>
            </div>
            
            <div class="ejemplos">
                <h4>📝 Ejemplos:</h4>
                <ul>
                    <li>2 m = 2 × 100 = 200 cm</li>
                    <li>350 cm = 350 ÷ 100 = 3 m 50 cm</li>
                    <li>1 m 25 cm = 125 cm</li>
                </ul>
            </div>
            
            <div class="problema">
                <h4>📐 Problema:</h4>
                <p>Una cuerda mide 2 m 40 cm. ¿Cuántos cm son?</p>
                <p>2 m = 200 cm</p>
                <p>200 + 40 = <strong>240 cm</strong></p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "¿Cuántos cm son 4 m 50 cm?",
                indicador: "Convertir m a cm",
                opciones: [
                    { letra: "A", texto: "450 cm", correcta: true },
                    { letra: "B", texto: "45 cm", correcta: false },
                    { letra: "C", texto: "4.500 cm", correcta: false }
                ],
                explicacion: "4 m = 400 cm, + 50 cm = 450 cm"
            },
            {
                texto: "¿Cuántos metros son 500 cm?",
                indicador: "Convertir cm a m",
                opciones: [
                    { letra: "A", texto: "5 m", correcta: true },
                    { letra: "B", texto: "50 m", correcta: false },
                    { letra: "C", texto: "0,5 m", correcta: false }
                ],
                explicacion: "500 ÷ 100 = 5 m"
            },
            {
                texto: "Una cinta de 180 cm, ¿cuánto es en m y cm?",
                indicador: "Convertir",
                opciones: [
                    { letra: "A", texto: "1 m 80 cm", correcta: true },
                    { letra: "B", texto: "18 m", correcta: false },
                    { letra: "C", texto: "1 m 8 cm", correcta: false }
                ],
                explicacion: "180 = 100 + 80 = 1 m 80 cm"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA23: ÁREA (2 clases)
    // ═══════════════════════════════════════════════════════════════
    
    "OA23_M1_concepto_area": {
        oa: "OA23",
        titulo: "¿Qué es el área?",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy aprenderemos qué es el área: cuánto espacio ocupa una figura.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Área = espacio que ocupa</h3>
                <p>Contamos cuántos cuadraditos caben dentro.</p>
            </div>
            
            <div class="unidades">
                <h4>📐 Unidades de área:</h4>
                <ul>
                    <li><strong>cm²</strong> = centímetro cuadrado (pequeño)</li>
                    <li><strong>m²</strong> = metro cuadrado (grande)</li>
                </ul>
            </div>
            
            <div class="visual">
                <h4>🔲 Ejemplo:</h4>
                <pre>
┌─┬─┬─┐
├─┼─┼─┤
└─┴─┴─┘</pre>
                <p>Esta figura tiene <strong>6 cuadraditos</strong> = 6 cm²</p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 El escenario de Taylor:</h4>
                <p>Mide 20 m × 15 m = 300 m²</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "El área se mide en:",
                indicador: "Unidades de área",
                opciones: [
                    { letra: "A", texto: "Unidades cuadradas (cm², m²)", correcta: true },
                    { letra: "B", texto: "Metros (m)", correcta: false },
                    { letra: "C", texto: "Litros (L)", correcta: false }
                ],
                explicacion: "El área usa unidades cuadradas porque mide superficie."
            },
            {
                texto: "Si una figura tiene 8 cuadraditos de 1cm×1cm, ¿cuál es su área?",
                indicador: "Contar área",
                opciones: [
                    { letra: "A", texto: "8 cm²", correcta: true },
                    { letra: "B", texto: "8 cm", correcta: false },
                    { letra: "C", texto: "16 cm²", correcta: false }
                ],
                explicacion: "8 cuadraditos = 8 cm²"
            },
            {
                texto: "¿Qué mide el área?",
                indicador: "Concepto",
                opciones: [
                    { letra: "A", texto: "El espacio que ocupa una superficie", correcta: true },
                    { letra: "B", texto: "El borde de una figura", correcta: false },
                    { letra: "C", texto: "El peso de una figura", correcta: false }
                ],
                explicacion: "Área = superficie interior de una figura"
            }
        ]
    },
    
    "OA23_M2_area_rectangulo": {
        oa: "OA23",
        titulo: "Área de rectángulos",
        leccion: 2,
        personaje: "Taylor Swift",
        proposito: "Hoy calcularemos el área de rectángulos y cuadrados con una fórmula.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Fórmula del área:</h3>
                <p><strong>Área = largo × ancho</strong></p>
            </div>
            
            <div class="ejemplo">
                <h4>📐 Rectángulo de 5 cm × 3 cm:</h4>
                <p>Área = 5 × 3 = <strong>15 cm²</strong></p>
            </div>
            
            <div class="cuadrado">
                <h4>🔲 Cuadrado de 4 cm × 4 cm:</h4>
                <p>Área = 4 × 4 = <strong>16 cm²</strong></p>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Póster de Taylor: 60 cm × 40 cm</h4>
                <p>Área = 60 × 40 = 2.400 cm²</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Rectángulo de 6 cm × 4 cm. ¿Área?",
                indicador: "Calcular área",
                opciones: [
                    { letra: "A", texto: "24 cm²", correcta: true },
                    { letra: "B", texto: "10 cm²", correcta: false },
                    { letra: "C", texto: "20 cm²", correcta: false }
                ],
                explicacion: "6 × 4 = 24 cm²"
            },
            {
                texto: "Cuadrado de lado 5 m. ¿Área?",
                indicador: "Área de cuadrado",
                opciones: [
                    { letra: "A", texto: "25 m²", correcta: true },
                    { letra: "B", texto: "20 m²", correcta: false },
                    { letra: "C", texto: "10 m²", correcta: false }
                ],
                explicacion: "5 × 5 = 25 m²"
            },
            {
                texto: "Un terreno tiene área de 30 m² y largo de 6 m. ¿Ancho?",
                indicador: "Encontrar lado",
                opciones: [
                    { letra: "A", texto: "5 m", correcta: true },
                    { letra: "B", texto: "24 m", correcta: false },
                    { letra: "C", texto: "36 m", correcta: false }
                ],
                explicacion: "30 ÷ 6 = 5 m"
            }
        ]
    },

    // ═══════════════════════════════════════════════════════════════
    // OA27: GRÁFICOS (1 clase)
    // ═══════════════════════════════════════════════════════════════
    
    "OA27_M1_graficos": {
        oa: "OA27",
        titulo: "Leer gráficos",
        leccion: 1,
        personaje: "Taylor Swift",
        proposito: "Hoy leeremos pictogramas y gráficos de barras.",
        
        contenido: `
            <div class="concepto-clave">
                <h3>🎯 Tipos de gráficos:</h3>
                <ul>
                    <li><strong>Pictograma:</strong> usa dibujos</li>
                    <li><strong>Gráfico de barras:</strong> usa barras</li>
                </ul>
            </div>
            
            <div class="escala">
                <h4>📊 La escala:</h4>
                <p>A veces cada símbolo vale más de 1.</p>
                <p>Ejemplo: ⭐ = 5 votos</p>
                <p>⭐⭐⭐ = 15 votos</p>
            </div>
            
            <div class="leer">
                <h4>💡 Para leer un gráfico:</h4>
                <ol>
                    <li>Mira el título</li>
                    <li>Revisa la escala</li>
                    <li>Lee cada barra o símbolo</li>
                </ol>
            </div>
            
            <div class="ejemplo-taylor">
                <h4>🎤 Votación de canciones favoritas:</h4>
                <p>Si 1 ⭐ = 10 votos:</p>
                <p>Shake It Off: ⭐⭐⭐⭐ = 40 votos</p>
                <p>Blank Space: ⭐⭐⭐ = 30 votos</p>
            </div>
        `,
        
        preguntas: [
            {
                texto: "Si ⭐ = 5 y hay ⭐⭐⭐⭐, ¿cuántos son?",
                indicador: "Leer pictograma con escala",
                opciones: [
                    { letra: "A", texto: "20", correcta: true },
                    { letra: "B", texto: "4", correcta: false },
                    { letra: "C", texto: "9", correcta: false }
                ],
                explicacion: "4 × 5 = 20"
            },
            {
                texto: "En un gráfico de barras, ¿qué representa la altura de la barra?",
                indicador: "Interpretar gráfico",
                opciones: [
                    { letra: "A", texto: "La cantidad o frecuencia", correcta: true },
                    { letra: "B", texto: "El nombre de la categoría", correcta: false },
                    { letra: "C", texto: "El color", correcta: false }
                ],
                explicacion: "La altura muestra cuánto hay de cada cosa."
            },
            {
                texto: "Si 🍎 = 2 manzanas y hay 🍎🍎🍎🍎🍎, ¿cuántas manzanas hay?",
                indicador: "Pictograma",
                opciones: [
                    { letra: "A", texto: "10 manzanas", correcta: true },
                    { letra: "B", texto: "5 manzanas", correcta: false },
                    { letra: "C", texto: "7 manzanas", correcta: false }
                ],
                explicacion: "5 × 2 = 10 manzanas"
            }
        ]
    }
};

// Exportar para uso en LOLA
if (typeof window !== 'undefined') {
    window.CLASES_MATEMATICAS = CLASES_MATEMATICAS;
}
