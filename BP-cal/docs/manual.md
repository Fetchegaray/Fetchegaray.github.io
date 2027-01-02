# Manual de BP-cal

## Para qué sirve
BP-cal estima el **bollard pull (BP) mínimo** que necesita un remolcador, o un grupo de remolcadores, para tres maniobras: remolque en mar, remolque en río y maniobra en puerto. También propone o permite dibujar la configuración del convoy, verifica las líneas y compara contra la flota propia.

Es una herramienta de planificación. No reemplaza el cálculo aprobado por la sociedad de clasificación o el surveyor de garantía.

## Ayudas y referencias
- **Ayuda:** el botón «?» abajo a la derecha (en el celular, «Ayuda» en el menú) abre el panel de ayuda, con cuatro partes:
  - **Asistente:** escribí la pregunta como te salga. Con la sesión iniciada responde un asistente con IA que usa este manual, lo que fue aprendiendo y la pestaña que estás viendo; puede proponer botones para ir directo a una pestaña o a una parte del manual. Sin sesión, o si la IA no está disponible, busca en el manual. Hay un límite de 60 preguntas por día a la IA.
  - **👍 Sirvió / 👎 No sirvió:** con 👍 la respuesta queda como conocimiento para las próximas consultas. Con 👎 podés escribir lo que esperabas y queda para que el administrador la revise.
  - **Manual:** este mismo manual, con índice y buscador. También se puede descargar.
  - **Novedades:** qué cambió en cada versión.
  - **Aprendizaje** (solo el administrador de la plataforma): consultas marcadas con 👎 para revisar, estadística de los últimos 30 días y las respuestas aprendidas, para corregirlas, desactivarlas o agregar nuevas.
- Al pasar el mouse sobre cualquier dato a cargar (o al tocarlo en el celular) aparece qué es y un ejemplo.
- Debajo de las pestañas está la franja **Normas y referencias**: DNV-ST-N001, IMO MSC/Circ.884, reglas DNV de remolcadores, ITTC-57 y Denny–Mumford, OCIMF y PIANC. Al pasar el mouse sobre cada una se ve qué parte del cálculo sale de ella. Los criterios prácticos que no son de norma están marcados aparte y se pueden editar.

## Pestañas
- **Cálculo:** datos del remolcado, condiciones de diseño y coeficientes. El resultado se actualiza solo. Muestra el BP mínimo, los casos verificados, la tabla de fuerzas, los gráficos y qué remolcadores de la flota alcanzan. Desde acá se guarda el cálculo y se arma el informe PDF.
- **Convoy:** dibujo a escala en planta. Con «Propuesta automática», la herramienta elige maniobra, cantidad de remolcadores y cuáles de la flota usar. Con «Manual» elegís todo vos. Los remolcadores y los puntos de firme de los cabos (círculos vacíos) se pueden arrastrar; al mover algo, la configuración pasa a manual. «Rehacer propuesta» vuelve a la automática.
- **Operaciones especiales:** tracción de tubería, y retenida o tiro con una fuerza pedida. Pide los datos de la operación elegida y calcula el BP. Tiene su propio guardado e informe PDF.
- **Flota:** alta, edición y baja de remolcadores, con su BP certificado, fechas y el certificado adjunto (PDF o imagen, hasta 15 MB) la manga, el calado, los datos del guinche y la liberación de emergencia, el amarre habitual y el **cable de remolque** del guinche (material, diámetro, MBL, largo a bordo, peso sumergido y factor de seguridad propio del cable). Desde la lista se ve o se descarga. Si también usás App Meteo, desde acá traés sus buques (ver «Traer buques de App Meteo»). También está el respaldo: descargar y cargar un archivo con la flota, los certificados y los cálculos.
- **Guardados:** cálculos guardados, para abrir, sacar el PDF o borrar.
- **Método:** resumen de las fórmulas y criterios.
- **Herramientas:** cuenta y usuarios: sesión, empresa, cambio de contraseña, empresas de BP-cal (administrador de la plataforma), usuarios de la empresa y últimos movimientos (titular y administrador).
- **Ayuda:** abre el panel de ayuda (en la computadora también está el botón «?»).

## Datos del remolcado
- **Tipo:** buque de formas finas, buque de formas llenas, barcaza con proa lanzada o pontón de proa y popa rectas. El tipo carga coeficientes típicos (Cb, factor de forma, Cp, Cd de viento, reflexión de olas), que se pueden cambiar en «Coeficientes y eficiencia».
- **Eslora, manga y calado:** en la flotación. Si solo tenés la eslora total, usala: queda del lado seguro.
- **Desplazamiento (opcional):** si lo cargás, el Cb se calcula solo como Δ / (L × B × T × densidad).
- **Alturas expuestas:** de frente (puntal − calado + carga o superestructura, vista de proa) y de costado (promedio a lo largo de la eslora). Con ellas salen las áreas al viento. Ej.: 4,55 − 1,50 + 8,00 = 11,05 m.
- **Hélices:** si el remolcado tiene hélices, trabadas o girando libres, suman resistencia.

## Cómo calcula
`BP requerido = (Σ resistencias / Te) × (1 + margen)`

### Resistencias
- **Viento:** `½ · 1,225 · Cd · A · V²`.
- **Casco:** `½ · ρ · V² · [(1+k) · Cf · S + Cp · B · T]`.
  - Cf: línea ITTC-57.
  - S: superficie mojada, por Denny–Mumford (`1,7·L·T + Cb·L·B`).
  - Cp · B · T: resistencia de forma, que en pontones y barcazas de proa recta es la mayor parte.
- **Hélices:** `½ · ρ · Cd · (π·D²/4) · n · V²`, con Cd 0,8 trabadas y 0,35 libres.
- **Olas (deriva media):** `ρ · g · Hs² · B · R² / 16`.
- **Poca profundidad (río):** la resistencia del casco se multiplica por `1 + (T/h)²`.
- **Corriente de través (puerto):** `½ · ρ · Cd · L · T · V²`. Cd crece al bajar la relación profundidad/calado: de 0,6 en aguas profundas a 3,0 con h/T = 1,1 (curvas tipo OCIMF).

### Casos
- **Mar:**
  - A, sostener a velocidad cero sobre el fondo con viento, corriente de proa y olas de diseño (criterio DNV-ST-N001, ex GL Noble Denton 0030/ND). Referencia para mar abierto: 20 m/s, 0,5 m/s y Hs 5 m.
  - B, llegar a la velocidad de tránsito con calma.
- **Río:**
  - A, remontar a la velocidad pedida sobre el fondo, contra corriente y viento.
  - B, sostener posición.
  - Margen por defecto: 15 %, para gobierno en curvas.
- **Puerto:**
  - A, sostener el buque de través, con margen dinámico (PIANC: 20 a 25 %) y eficiencia de la maniobra (0,9 para ASD o tractor empujando, 0,75 para convencional tirando). El resultado es la **suma** de BP, repartida entre los remolcadores. Con viento o corriente oblicuos se toma la fuerza con la velocidad completa por el seno del ángulo, y si vienen de bandas opuestas igual se suman, por si uno afloja antes que el otro. Es un criterio conservador, y Convoy usa la misma fuerza.
  - Cantidad de remolcadores: por defecto **según manga y eslora**: 2 (proa y popa); 3 cuando la manga supera 48 m o la eslora supera 300 m, con el tercero empujando de través donde lo pida el práctico. Los dos límites se editan. También se puede fijar a mano de 1 a 4.
  - Reparto: los de proa y popa tiran desde la banda de afuera y alejan el buque del muelle; el de través empuja desde afuera y lo acerca. Cuando trabajan los tres, el de través toma un tercio y proa y popa el resto, según «Parte que toma el de proa». Con los remolcadores en las puntas, ese porcentaje es la posición del centro de presión de viento y corriente (50 % en el medio).
  - Si viento y corriente alejan el buque del muelle y no hay remolcador de través, los de proa y popa no ayudan a acercarlo: el buque se arrima con sus cabos y sus máquinas, y la herramienta lo avisa.
  - B (opcional), frenar el buque desde una velocidad en una distancia dada, por energía cinética, con 10 % de masa agregada.

### Eficiencia Te
El BP certificado se mide a punto fijo con mar calma. Con olas, el remolcador entrega menos. La tabla de Te por BP y Hs trae por defecto los valores de GL Noble Denton 0030/ND (Tabla 12-3), pensados para remolcadores oceánicos. Con BP en toneladas y Te en %:
- En calma: 80.
- Con Hs 2 m: 50 + BP, hasta 80.
- Con Hs 3 m: 30 + BP hasta 30 t; 52,5 + BP/4 entre 30 y 90 t; 75 desde 90 t.
- Con Hs 5 m: BP hasta 30 t; 7,5 + 0,75 × BP entre 30 y 90 t; 75 desde 90 t.

Un remolcador de puerto puede rendir bastante menos con olas: si es tu caso, bajá los valores.

Verificalos con la edición vigente de DNV-ST-N001 y editalos si corresponde. Entre valores se interpola.

## Gráficos
- **Gráfico de fuerzas:** cuánto aporta cada componente en cada caso.
- **Polar por ángulo:** BP requerido si todo el ambiente (viento, corriente y olas) llega desde cada dirección. 0° es de proa y 90° de estribor. Sirve para ver el rumbo más desfavorable. En remolque, los círculos verdes son los BP de la flota. El punto naranja se puede arrastrar sobre la curva para leer el BP de cualquier ángulo (o moverlo con las flechas del teclado); con doble clic vuelve al máximo, que queda marcado con un círculo hueco.
- **BP según la velocidad:** en remolque, curvas con calma y con viento y olas de diseño, con la velocidad pedida marcada y las líneas de BP de la flota. En puerto, BP total según el viento, con y sin corriente, y el BP sumado de los mejores remolcadores de la flota.

## Convoy
### Maniobras
- **Tiro de popa con guinche:** remolque de mar, con cable largo, pennant y brida en barcazas y pontones.
- **Tiro de popa con gancho:** río y puerto, con cabo corto. En barcazas y pontones con un solo remolcador va con brida.
- **Tiro de proa:** el remolcador da el cabo desde su proa (típico ASD) y tira dando atrás o girado. Eficiencia 0,9; en convencional 0,5.
- **Abarloado (acoderado):** remolcador al costado, a la banda que elijas. El spring de proa toma el tiro avante, el spring de popa trabaja al dar atrás, y los cabos de proa y popa lo mantienen. Eficiencia 0,85.
- **Empuje:** remolcador empujando, con trincas en remolque y de frente contra el costado en puerto.
- **Remolcador de cola:** atado a la popa del remolcado, para gobierno y frenado. No suma tiro hacia adelante.

### Mover los puntos de firme de los cabos
- **Guinche, gancho, proa y cola:** se arrastra el punto de amarre sobre el borde del casco del remolcado.
- **Abarloado y trincas de empuje (en remolque):** se arrastra cada punta del cabo, en la cubierta del remolcado y en la del remolcador. El punto del remolcador se mueve con él; el del remolcado queda fijo donde lo pusiste. Si dos cabos comparten la bita, al arrastrar se separa uno y el otro queda.
- **Volver atrás:** doble clic en un punto del abarloado o de una trinca lo devuelve a su lugar. «Rehacer propuesta» o cambiar la forma de trabajo borra todos los cambios.
- **Tensión:** en los springs se recalcula con el ángulo real en planta (tiro ÷ coseno). Si el spring queda orientado al revés y no puede tomar el tiro, se marca «Mal orientado» y la configuración no alcanza. Los cabos de proa y popa y las trincas siguen con su tensión estimada, que no depende del ángulo.

### Propuesta automática
- Mar: guinche. Río: gancho.
- Puerto: un remolcador en el **panamá de proa** y otro en el **panamá de popa**, con tiro de proa (ASD o tractor) o con gancho (convencional), abiertos a unos 90° desde la banda de afuera, que es la posición para sostener el buque frente al muelle. En punteado se ve dónde van en la aproximación: en línea, el de proa adelante y el de popa atrás, frenando y gobernando (el frenado se verifica con «Verificar frenado del buque»). Si van 3, el tercero empuja de través en el medio, desde afuera.
- Busca la menor cantidad de remolcadores de la flota que alcanza, con el menor BP total, hasta 4. Si no hay combinación, propone remolcadores genéricos con el BP necesario.

### Aporte de cada remolcador
BP × Te (en remolque) × forma de trabajo × coseno del ángulo de su línea respecto de la dirección en que hay que tirar. En puerto, la forma de trabajo nunca rinde más que la «Eficiencia del remolcador en la maniobra» cargada en Cálculo. Con varios remolcadores tirando del mismo remolcado se aplica un factor por interacción (0,9 por defecto, editable). Es un criterio práctico.

### Líneas
- **Número y color:** cada cabo tiene un número y un color propios, iguales en el dibujo y en la lista. Hay 8 colores; con más de 8 cabos se repiten, pero el número no. En el dibujo, el estado va aparte: borde verde y ✓, cumple; borde rojo y ✕, no cumple; sin borde y con ?, falta cargar el MBL.
- **Lista de cabos:** agrupada por remolcador, con lo que necesita cada uno («Necesita»), el campo para cargar su MBL y su estado. Con Tab o Enter pasás al MBL siguiente. «Necesita» es el mayor de los valores que definen si cumple.
- **Detalle del cabo:** tocá un cabo en la lista o en el dibujo para ver su material, su tensión y una barra por cada criterio, con una marca donde cae tu MBL. Las flechas ‹ › pasan al anterior y al siguiente. En abarloado y empuje, «Copiar material y MBL» los lleva a los otros cabos del mismo remolcador.
- **Tensión:** la parte de la fuerza de cada remolcador dividida por el coseno del ángulo. En la brida se reparte entre las patas según su ángulo. Es la tensión con la fuerza que necesita la maniobra, no con el BP pleno. Abarloado: el spring de proa toma todo el tiro, el de popa se estima en 70 % y los cabos de proa y popa en 25 % del tiro del remolcador en la maniobra. Empuje: cada trinca, 35 %. Remolcador de cola, y remolcadores de puerto que en esa condición no toman fuerza: se usa su BP, porque no hay una fuerza de maniobra calculada. Las estimadas se marcan en el dibujo con línea punteada.
- **MBL requerido:** el mismo criterio para todas las líneas (cable, pennant, bridas, cabos, springs y trincas) y en los tres modos. El detalle de cada cabo muestra todos los valores.
  - Verificaciones, cada una con su margen en % (MBL ÷ requerido − 1):
    - **Para la maniobra:** MBL ≥ factor de seguridad de la operación × tensión de la línea. El factor es de cada cálculo («Factor de seguridad de la operación» en el convoy, 2,5 por defecto). Es la que define si la línea alcanza.
    - **Carga de trabajo del cable:** la tensión de diseño no supera MBL ÷ factor propio del cable, el que se carga en Flota (por ejemplo, 1:5). También define si alcanza. Si el cable no tiene el factor cargado, no se verifica y se avisa.
    - **Criterio IMO / DNV (MSC/Circ.884):** 3 × BP hasta 40 t; (3,8 − BP/50) × BP de 40 a 90 t; 2 × BP por encima, con el BP certificado del remolcador. Pennant y brida de acero: igual que el cable; de fibra, 2,3 × con BP menor a 50 t y 1,5 × con BP mayor. Se muestra como referencia y, si no cumple, como aviso: no cambia el resultado de la operación, pero es el criterio que pide un surveyor de garantía en remolque oceánico.
    - **Cabos del abarloado y trincas:** la norma no da fórmula para ellos. Se aplica por analogía la misma relación MBL / BP a su tensión con el remolcador a BP pleno. Es un criterio propio, no normativo, y se marca «por analogía».
  - **BP pleno en abarloado y trincas:** además del MBL por la maniobra, el MBL tiene que superar la tensión con el remolcador a BP pleno, para que el cabo no se corte si se usa toda la potencia. También define si alcanza. No lleva factor de seguridad (criterio propio): si se va a trabajar a pleno, tomá como mínimo el MBL IMO / DNV.
  - Las defensas del abarloado se siguen calculando con los cabos a BP pleno.
- **Cable de mar:**
  - Los datos salen de **Flota** (cable de remolque del remolcador). Si el remolcador no lo tiene cargado, el convoy lo pide: lo cargás ahí mismo y queda guardado en la flota, o seguís con el **cable ideal**: MBL mínimo DNV / IMO, largo `1800 × BP / MBL` redondeado a 10 m y peso sumergido estimado en 0,05 kg/m por t de MBL (acero, aproximado). Lo que cambies en la tabla de líneas vale solo para ese cálculo.
  - **Cable a bordo:** se verifica contra el largo mínimo `1800 × BP / MBL` (IMO MSC/Circ.884, reglas DNV para remolcadores). Es lo que tiene que haber en el guinche, no lo que se larga.
  - **Largo filado por tramo:** mar / costa y, si lo marcás, río / canal, cada uno con su profundidad mínima. Si dejás el filado vacío, la herramienta toma el más largo que no toca fondo, hasta el cable a bordo. El filado real lo decide el capitán según el tramo y el estado del mar.
  - Catenaria de cada tramo con el peso sumergido del cable: la flecha se calcula con la tensión mínima y con la de diseño. Se pide que quede por debajo del 80 % de la profundidad mínima del tramo. En remolque de río hay un solo tramo, con la profundidad cargada en Cálculo.

### Defensas de cubierta (abarloado)
- **Energía de contacto:** ½ × masa reducida × v² × 0,5, con masa agregada lateral 1 + 2T/B en cada casco, × 1,5 por contacto anormal (PIANC WG33, OCIMF STS). Dos cubiertas en contacto tienen que absorberla. Velocidad de contacto por defecto: 0,15 m/s con calma.
- **Compresión:** componentes de los cabos hacia el remolcado, en el peor caso (avante o dando atrás), × (1 + Hs), hasta × 2. Cada cubierta trabaja al 70 % de su reacción.
- **Rendimiento de una cubierta rellena con cabos:** se estima como 0,35 de una defensa cilíndrica de goma del mismo diámetro (ancho ≈ 0,28 × diámetro). Es un criterio práctico y se puede editar.
- **Recomendación:** menor diámetro disponible que cumple energía y compresión, con separación de al menos 2,5 m. Mínimo 3 cubiertas a lo largo del costado de contacto, colgadas a la altura del verduguete o la regala del remolcador, más una en el hombro de proa y otra en la aleta.
- **Roce:** μ × compresión. Sirve como referencia y para dimensionar el amarre de cada defensa (MBL ≥ 3 × el corte). No se cuenta para el tiro: lo toma el spring.
- Cargá el desplazamiento del remolcador en Flota; si falta, se estima por la eslora.

## Operaciones especiales
La primera vez se abre un **asistente** de cinco pasos: operación, datos, lugar, buque y condiciones. Cada paso pide solo lo que hace falta. Después queda la pantalla con el resultado, y desde ahí **Nueva operación** o **Editar con el asistente**.

### Operaciones disponibles
- **Tracción de tubería:** pull-in con HDD o tiro entre la costa y el lecho.
- **Retenida en monoboya:** pull-back de un tanquero. La fuerza la define la terminal; la línea se pide con MBL de 3 veces el BP (OCIMF).
- **Desencallar un buque:** estima lo que apoya por el calado perdido, le resta marea y alije, y da la fuerza por remolcador según el fondo.
- **Sostener una unidad flotante:** pontón, artefacto o buque sin propulsión, con viento, corriente y olas.
- **Remolque de manguera o lingada flotante:** resistencia según largo, diámetro y velocidad.
- **Tendido de cable o umbilical:** tensión en la salida y radio de curvatura en el fondo.
- **Maniobra de anclas:** recuperar un ancla enterrada, o tender y probar.
- **Retenida o tiro con fuerza pedida:** cuando el cliente ya da las toneladas.
- **Operación a medida:** si ninguna sirve. Se le pone nombre y se cargan las fuerzas a vencer: conocida, fricción, resistencia en el agua, viento o peso colgado, cada una con su ángulo respecto del tiro.

### Informe
Incluye la **ubicación de trabajo** (coordenadas, rumbo, posición del buque y profundidad) y, si el traslado está activo, la **derrota propuesta** con cada punto, rumbos, distancias y horas. Con la carta activa, los planos llevan batimetría. No sirven para navegar.

La pantalla pide solo los datos de la operación elegida. Los cálculos se guardan en **Guardados** como «Operación especial». La usa quien tiene habilitado el módulo Remolque en mar.

### Tracción de tubería
- **Qué hace el buque:** retén en la cola (la tubería va hacia tierra, como en un pull-in con HDD), retén en la punta de mar (la mantiene tensa y alineada), retén de costado, o tractor principal. Como retén, el esfuerzo de mover la tubería lo hace otro.
- **La fuerza pedida es:** fuerza real en la línea o BP certificado del buque. No es lo mismo: con olas, un buque de 40 t de BP pone bastante menos de 40 t en la línea. Ante la duda, confirmalo con quien pide el servicio.
- **Datos de la tubería:** el espesor y el hormigón y las bolsas de flotación vienen con valores supuestos (19,1 mm, 100 mm y 250 kg/m). Hay que reemplazarlos por los del proyecto: definen si la tubería flota y cuánto hay que tirar.
- **Resultados:** BP necesario, tiro que sostiene cada remolcador, verificación de la línea, peso en el agua, tiro del tractor principal según cuánta tubería hay en el agua, seguridad contra el corrimiento lateral y tensión para sostener un tramo sin apoyo.

### Buque genérico o de la flota
- **Genérico:** la app avisa que no se verificó ningún remolcador y muestra los **valores mínimos** que tiene que cumplir el que se elija: BP, MBL, cable a bordo, tiro del guinche, freno, liberación de emergencia, medición de tensión y calado. Si ponés un BP a comparar, además dice si alcanza.
- **De la flota:** usa el BP, las medidas, el cable, el guinche y el amarre cargados en su ficha, y los compara con el pedido. Los campos de Guinche y liberación con 0 toman los de la ficha.

### Si falta el espesor del hormigón
En «Dato del hormigón» elegí «No lo tengo». La app usa 100 mm como referencia y muestra una tabla con lo que pasa de 0 a 150 mm. El BP y la línea del buque no dependen de ese dato.

### Capacidades que pide el cliente
Compara el pedido con el buque: sostener la fuerza, mantener el corredor sin DP, recoger y largar cable con carga, corregir posición, registrar la tensión y liberar en emergencia. Lo que no está cargado sale como «Falta dato»: se completa en **Guinche y liberación**. Debajo se tilda la documentación lista. Todo va al informe PDF.

### Pronóstico de App Meteo (opcional)
Se activa en **Módulos**. Trae 7 días de viento, olas, corriente y marea para la coordenada de la operación, con los modelos y pesos de App Meteo (sin Windguru, MET Norway ni NOAA).
- **Desde qué día** y **Cantidad de días** (debajo de la casilla del pronóstico, en Módulos): el período donde se busca la ventana, de 1 a 7 días. La operación tiene que empezar y terminar adentro. No es la duración de la operación, que se carga en Lugar y duración o sale de la velocidad de jalado. El pronóstico llega a 7 días desde hoy; si el período queda afuera, la app lo avisa y usa las condiciones cargadas a mano.
- Calcula el BP hora por hora y marca las ventanas donde toda la operación queda dentro de los **Límites para operar** y del BP del buque.
- Tocá una ventana, o una hora de la tabla, para elegir el inicio. El cálculo usa el peor viento, la peor corriente y la peor ola de ese lapso, aunque no coincidan en la hora, y los campos de condiciones quedan bloqueados.
- **Horario de trabajo** (en Lugar y duración): «Corrido» permite trabajar de día o de noche. «Solo diurno» pide que toda la operación entre entre la salida y la puesta del sol del lugar; si no entra, la app lo avisa.
- **Con el traslado activo**, la app no propone inicios anteriores al arribo a zona. Las horas entre el arribo y el inicio se cuentan corridas. En corrido, arranca apenas llega si el tiempo lo permite. En diurno, si llega de noche o no alcanza la luz que queda, espera. Muestra las horas de espera y cuántas son de noche.
- **Recomendación por marea** (con la carta activa): sigue al buque cada 10 minutos, con el fondo en su posición y la marea de ese momento, y recomienda el primer inicio que deja el **Agua mínima bajo la quilla**. Si ninguno llega, muestra el que más agua deja. No cambia el inicio solo: se acepta con el botón «Usar…». La tabla hora por hora trae la columna «Agua mín.». Supone avance parejo y muestra cuánta agua queda si la maniobra se atrasa 1 h. El aviso de «toca fondo en bajamar» puede seguir apareciendo, porque toma la bajamar más baja en todo el recorrido por si la maniobra se atrasa.
- En el gráfico, azul es la operación elegida, amarillo la espera en zona y gris las horas que no se pueden usar.
- Al apagarlo vuelven las condiciones cargadas a mano.
- Cerca de la costa, la corriente y la marea del modelo son orientativas: confirmalas con la tabla del SHN y con medición.

### Informe PDF: estudio de factibilidad
Dictamen, indicadores y lista de lo que falta resolver en la primera hoja. Después, según los datos cargados: ventana de operación con el pronóstico hora por hora, agua bajo la quilla, ubicación, capacidad del buque, verificación del pedido, tubería, traslado y cronograma. El anexo lleva los avisos, los datos y el método.
- **Dictamen:** «Factible» si el inicio elegido cumple tiempo, arribo, luz y agua, y no falta nada. «Con condiciones» si hay que cambiar la hora o quedan datos sin confirmar. «No factible» si el BP no alcanza o ningún inicio del período cumple.
- En los gráficos, azul es el inicio elegido y verde el recomendado. En el cronograma, el inicio elegido sale en rojo si no cumple.

### Traslado (opcional)
Se activa en **Módulos**. Calcula distancia y horas desde el amarre del buque hasta la operación. Toma el amarre de la ficha del remolcador, o el que cargues ahí. Con el pronóstico activo se puede cargar la **Zarpada prevista**: vacía, cuenta como si el buque zarpara ahora y el arribo se corre a medida que pasa el tiempo; cargala para dejarlo fijo. Desde Puerto Galván al Golfo San Matías propone una derrota aproximada. En la carta se arrastran los puntos, se agregan con el botón y se borran con doble clic. Sirve para estimar: la derrota real se traza en App Meteo y en la carta náutica.

### Carta (opcional)
Se activa en **Módulos**. Muestra la lingada, el corredor, la línea y el buque al empezar (R) y al terminar (F). A se arrastra para mover la operación y B para girarla. Tiene señalización de OpenSeaMap y batimetría de la NOAA. No reemplaza la carta náutica.

### Agua bajo la quilla
Con la carta activa, la app busca la profundidad en la posición del buque al empezar, al terminar y en el recorrido. Le resta la bajamar y el calado, y avisa si toca fondo o si queda menos que el **Agua mínima bajo la quilla** (1,5 m por defecto, criterio práctico).
- **Con el pronóstico activo:** usa la marea más baja de la operación según el modelo, en todo el recorrido, por si la maniobra se atrasa.
- **Sin pronóstico:** usa la «Bajamar, bajo el nivel medio» que cargues.
- La grilla es de unos 450 m: sirve para detectar el problema, no para aprobar la maniobra. Confirmalo con la batimetría del lugar y la tabla del SHN.
- Si no se pudo traer la profundidad, la app avisa que no se verificó.

### Retenida o tiro con fuerza pedida
El mismo cálculo del buque y de la línea, sin tubería. Sirve para cualquier maniobra en la que piden sostener una cantidad de toneladas.

### Ángulos
Viento, corriente y olas se cargan según de dónde vienen respecto de la dirección en que tira el buque: 0° en contra del tiro, 90° de través, 180° a favor.

### Cómo calcula las operaciones especiales
- **BP:** `BP × Te = √((T + Fx)² + Fy²) × (1 + margen)`, con T la fuerza en la línea y Fx, Fy el ambiente sobre el propio buque, en contra del tiro y de través. Lo que empuja a favor no se descuenta. Coeficientes aproximados del buque: Cd viento 1,0; corriente de proa 0,1 y de través según profundidad/calado; reflexión de olas R² 0,3. Margen por defecto 15 %, criterio práctico.
- **Línea:** MBL ≥ 2,5 × T × factor dinámico (1,3 por defecto, criterio práctico), y MBL ≥ factor propio del cable × T. El criterio IMO / DNV se muestra como referencia.
- **Peso en el agua:** acero + hormigón + contenido − empuje del agua − flotadores. No incluye el recubrimiento anticorrosivo.
- **Tiro principal:** fricción por peso, en el lecho y en tierra, más o menos la pendiente. Lecho: 1,2 al arrancar y 0,85 en movimiento (GL Noble Denton 0029/ND, verificar con la edición vigente). Rodillos: 0,1, criterio práctico. No incluye margen, el arrastre del cable de tiro ni la succión o el tapado de la zanja.
- **Corrimiento lateral:** método estático simplificado, tipo DNV-RP-E305, con la tubería apoyada y sin enterrar. Se pide 1,1.
- **Tramo sin apoyo:** `T = q × L² / (8 × desvío)`, con q el empuje lateral medio de corriente y olas. No cuenta la rigidez de la tubería.
- **Pull-in con HDD:** el tiro que se muestra es la fricción de lo que queda sobre el lecho más la retenida. No incluye el tiro dentro del pozo.
- **Curvatura:** `R = T / q` contra `E × D / (2 × σ)`, con E 207.000 MPa y σ el porcentaje cargado de la fluencia (60 % por defecto, criterio práctico).
- **Límites del buque:** máximo de cada condición por empuje, cambiando una por vez. No son límites de operación.
- **Golfo San Matías:** las condiciones de partida son supuestas.
- **Golfo San Jorge:** las olas y corrientes de partida salen de un estudio del INA para Comodoro Rivadavia (LHA-276-02-08, 2008). El viento es un supuesto. No son un pronóstico.

### Qué no cubre
Tensiones de curvado de la tubería, diseño de la zanja, anclajes en tierra, guinche principal ni el procedimiento de la operación. Eso es de la ingeniería del proyecto y del surveyor de garantía.

## Ingreso y cuenta

### Ingresar
Se entra por el menú principal de SAppS (https://fetchegaray.github.io/SApps/), con un solo ingreso para todas las apps: correo, contraseña y el código de 6 números de la app de autenticación del celular. Después tocá **BP-cal**. Si abrís el enlace directo sin haber ingresado, te lleva al menú.
- **Acceso:** te lo da el administrador de tu empresa, o el de la plataforma. Estar en otra app no alcanza.
- **Primer ingreso:** con la contraseña inicial que te dieron, activás el segundo factor (escaneás el QR con Google Authenticator, Microsoft Authenticator u otra) y elegís tu propia contraseña: 10 caracteres o más, con letras y números.
- **Cuánto dura:** la app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».
- **← Menú** vuelve a la pantalla con todas tus apps sin cerrar la sesión. **Cerrar sesión** la cierra.
- **Datos guardados sin ingresar:** si quedaron en este navegador, la app ofrece subirlos a tu empresa.

### Roles
- **Titular:** todo, incluidos los usuarios y otros titulares.
- **Administrador:** todo, incluidos los usuarios (menos los titulares).
- **Planificador:** calcula, guarda cálculos y edita la flota.
- **Lectura:** ve la flota, los certificados y los cálculos, abre y saca PDF, pero no guarda ni borra.

### Usuarios de la empresa (Herramientas → Usuarios)
Lo ven el titular y el administrador. Se puede:
- Dar de alta con correo, nombre, rol y contraseña inicial («Generar contraseña»). Pasale los datos por un canal seguro. Un compañero que ya usa otra app en la misma empresa se suma con su cuenta de siempre, sin contraseña inicial. Un correo que ya tiene cuenta en otra empresa solo lo suma el administrador de la plataforma.
- Cambiar el nombre y el rol.
- Elegir qué **módulos** usa cada persona: Remolque en mar, Remolque en río, Maniobra en puerto y Remolcadores (la flota). Solo se pueden repartir los que tiene habilitados la empresa, y eso lo define el administrador de la plataforma. Lo que no está habilitado no aparece en el menú. Los cálculos guardados de ese tipo se ven en la lista, pero no se abren ni se borran. Sin «Remolcadores», la flota se puede usar en los cálculos, pero no se cambia.
- Poner una contraseña inicial nueva y, si perdió el celular, reiniciar el segundo factor. Si la cuenta también se usa en App Meteo o en otra empresa, eso lo hace el administrador de la plataforma, porque cambia la cuenta en todos lados.
- Dar de baja: le quita solo BP-cal; en las otras apps sigue igual. Si no le queda ninguna app, la cuenta queda bloqueada pero no se borra. La empresa tiene que tener al menos un titular.

### Empresas
Las empresas, su límite de personas y sus módulos habilitados los maneja el administrador de la plataforma en la Consola master. Arriba de la tabla de usuarios también puede elegir de qué empresa ver los usuarios.

### Últimos movimientos (Herramientas)
Debajo de los usuarios, el titular, el administrador y el administrador de la plataforma ven los últimos movimientos de la empresa: altas, bajas y cambios de rol de usuarios, contraseñas iniciales nuevas (y si se reinició el segundo factor), cambios de la empresa y remolcadores o cálculos borrados, con fecha y quién lo hizo.

## Traer buques de App Meteo
Si tenés usuario en las dos apps, en **Flota → Traer buques de App Meteo**:
1. Tocá **Ver buques de meteo**. Aparecen los buques de tus empresas en App Meteo.
2. Tildá los que quieras traer, revisá el tipo (ASD, tractor, convencional u otro) y cargá el **BP certificado** de cada uno: en meteo no figura y sin él no se puede calcular.
3. Tocá **Traer los tildados**. Quedan en la flota de la empresa con el nombre, el tipo y el MMSI en las notas. Después podés completar matrícula, eslora, fechas y el certificado con «Editar».

Los que ya trajiste aparecen como «Ya está en la flota» y no se repiten. Lo pueden hacer el titular, el administrador y el planificador. Los cambios posteriores en meteo no pasan solos a BP-cal.

## Dónde quedan los datos
- **Con la sesión iniciada:** la flota, los certificados, los cálculos y tu tabla Te se guardan en la base de la empresa (Supabase), y los ve todo el equipo de la empresa desde cualquier equipo. Los datos de BP-cal están en una base aparte de los de App Meteo. La tabla Te es de cada usuario. La pantalla de la última vez queda en el navegador.
- **Sin sesión:** todo se guarda en el navegador de este equipo. Si borrás los datos del navegador, se pierden.
- **Pasar lo del navegador a la empresa:** al ingresar, si en ese navegador hay remolcadores o cálculos guardados sin sesión, la app ofrece subirlos. También se puede hacer después desde **Herramientas → Subir los datos de este navegador**. Lo subido queda además en el navegador, como copia.
- **Respaldo:** **Flota → Descargar respaldo** baja un archivo `.sapps`, cifrado, con la flota, los certificados, los cálculos y la tabla Te, con o sin sesión. **Cargar respaldo** los suma a donde estés trabajando. Lo abre cualquier empresa de SAppS que tenga esta app; con otros programas no se puede leer. Los `.json` de antes se siguen abriendo.
