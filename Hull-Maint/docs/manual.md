# Hull-Maint · Manual

## Qué hace
Inspección de estructuras, esquemas de pintura y plan de trabajo. Con fotos, mide óxido, deformaciones y grietas, y las compara con normas. Después arma el tratamiento, la mezcla de pinturas, el plan por jornadas y los partes diarios.

Es una ayuda para decidir. No reemplaza al inspector de la clase, a Prefectura ni a la ficha técnica del fabricante.

## Ingresar, volver al menú y salir
- Se entra por el **menú principal de SAppS** (https://app.sapps.com.ar/), con un solo ingreso para todas las apps: correo, contraseña y el código de 6 números del celular. El enlace directo a esta app lleva al menú si no ingresaste.
- **← Menú** guarda lo pendiente y vuelve a la pantalla con todas tus apps. **Cerrar sesión**, arriba a la derecha (**Salir** en el celular), guarda y cierra la sesión.
- La app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».

## Proyectos
- **Nuevo proyecto** pide un nombre y lo abre. **Papelera** muestra los borrados y permite recuperarlos.
- **Se guarda solo** a los pocos segundos de cada cambio, en la base de tu empresa. También con `Ctrl+S`.
- Si otra persona guardó el mismo proyecto mientras lo tenías abierto, la app avisa y deja elegir: abrir la otra versión o guardar la tuya como copia.

## Ayuda
- **Asistente:** responde con IA usando este manual, lo que fue aprendiendo y la pantalla que estás viendo. Hay un cupo de 60 preguntas por día y por persona.
- **Manual** se puede buscar por palabras. **Novedades** muestra qué cambió en cada versión. `F1` abre y cierra la ayuda.

## Cuenta, usuarios y permisos
- El titular o administrador de la empresa da de alta y de baja a su gente y reparte los módulos habilitados. Las empresas se manejan en la Consola master.
- Roles: **Titular** y **Administrador** manejan usuarios. **Proyectista** crea y cambia proyectos. **Lectura** solo mira.

## Inspección
### Con quién se controla
Arriba de Inspección, **Con quién se controla** guarda, para todo el proyecto, la clase del buque y los límites que te dieron.
1. Tocá **Con quién se controla** y elegí la **Sociedad de clasificación**. Están los 12 miembros de IACS (ABS, BV, CCS, CRS, DNV, IRS, KR, LR, ClassNK, PRS, RINA y TL), RS, otra sociedad y «Sin clase, solo Prefectura».
2. Dejá marcado **También Prefectura Naval Argentina** si corresponde.
3. En la tabla, cargá el límite de cada parte del casco que te haya dado el inspector: en mm, en veces el espesor de la chapa, o los dos.
4. En **De dónde salió** anotá inspector, fecha e informe. Sale en el informe de inspección.

No se encontró ninguna sociedad ni ordenanza de Prefectura que publique cuánto se puede abollar una chapa de acero en servicio. Lo decide el inspector en cada caso. Por eso la tabla arranca vacía: no es un error.

### Orden de los límites
- Primero mandan los límites cargados: los de la clase, los de Prefectura y el **Límite solo para este daño**. Si hay varios, se usa el más exigente.
- Sin límites cargados, la app compara con la IACS 47, que es de obra y reparación, y con una referencia en servicio de una directiva chilena de 1991. Orientan, no obligan.
- **DENTRO DE TOLERANCIA**: cumple. **A CONTROLAR**: pasa la tolerancia de obra, pero no la referencia en servicio. **FUERA DE TOLERANCIA**: pasa el límite.

### Fotos
**Sacar foto** abre la cámara del celular y **Subir fotos** toma archivos JPG, PNG o WebP. Se achican solas y se guardan en el depósito privado de la empresa, así se ven desde cualquier equipo. Sin conexión quedan en el celular y se suben cuando vuelve internet: no cierres la sesión ni borres los datos del navegador antes.

### Medir una deformación
1. Sacá la foto **de perfil**, con una regla recta apoyada en la chapa. De frente no se puede medir la flecha.
2. **Escala**: tocá los dos extremos de algo de medida conocida y poné cuánto mide.
3. **Flecha**: tocá los dos extremos sanos de la chapa y después **Seguir el borde y medir**, o tocá el punto más hondo.
4. Cargá **Dónde está** y el **Espesor de chapa** medido con ultrasonido.
5. **Contorno** mide la superficie deformada: tocá el borde y **Terminar**.
La medida en foto tiene un margen que la app muestra. Confirmala con regla y calibre.

### Grietas
**Buscar en la foto** marca trazos oscuros y finos. Decidí cada uno con **Confirmada con ensayo** o **No es**, o usá **Marcar una a mano**. La tolerancia es 0 mm. Mientras haya una sin descartar, no se puede crear la zona a pintar. No ve grietas cerradas ni tapadas por pintura.

### Óxido y estado de la pintura
En **Óxido**, ajustá la **Sensibilidad** hasta que lo rojo coincida con el óxido y tocá **Usar este valor**. El estado BUENO, REGULAR o MALO sale de la IACS Rec. 87: vale el peor de los tres valores.

### Qué ve la IA
1. **Pedirle a la IA que la mire** envía una copia chica de la foto a Cloudflare y propone qué daños se ven.
2. En cada uno tocá **Es correcto** o **No es**. Lo correcto se marca solo en «Qué se ve».
3. Si se equivocó, contale qué era y tocá **Guardar lo que aprendió**. Lo usa en las próximas fotos de tu empresa.
No mide ni dice si está en tolerancia. Hay un cupo de 40 fotos por día y por persona.

### Informe de daños
**Informe de daños** junta plano, fotos, medidas y diferencias con cada límite. **Imprimir o guardar en PDF** lo exporta. Todos los informes salen con el encabezado naranja de SAppS y el número de hoja al pie.

## Espesores
Guarda las mediciones de espesor y las picaduras por campaña, las compara con el límite de la clase y las muestra sobre un modelo del buque en 3D. Tiene cuatro solapas: **Buque en 3D**, **Mediciones**, **Límites** y **Armar el buque**. La ve quien tenga el módulo Inspección.

### Informes con croquis
- Si el PDF se hizo en computadora y trae dibujos con los espesores, la app los lee: cada número queda en su cuaderna, su banda y su chapa. Aparecen como **Croquis** entre las tablas.
- Cuando el croquis de cubierta trae las mismas chapas que una tabla, usa el croquis y deja la tabla sin tildar, para no repetir. Podés tildarla.
- En el forro, si el dibujo no trae el espesor original como texto, lo supone por las chapas vecinas y lo marca para revisar.
- **Para mirar en este informe** avisa lo que no coincide entre tablas y croquis. Si babor y estribor están cruzados en una tabla, se cambian con **Cambiar babor por estribor**.
- Cargá primero las cuadernas en **Armar el buque**: el lugar de cada punto se calcula al guardar.

### Armar el buque en 3D
1. En **Espesores**, elegí el tipo de casco, cargá eslora, manga y puntal, y tocá **Crear el buque**.
2. En **Armar el buque**, subí el plano de arreglo general (PDF o imagen). Si ya lo cargaste en Plano y zonas, usa ese.
3. **Marcar perfil**, en la vista de costado: tocá la popa, la proa, la quilla y la cubierta. Son cuatro toques y no importa si el plano está girado, escaneado o con la proa para cualquier lado.
4. **Marcar planta**, en la planta de la cubierta principal: tocá la popa y la proa en la línea de crujía, y el borde donde es más ancha. La app busca las líneas del dibujo y corrige puntal y manga con las medidas del plano. Rojo es la quilla, azul la cubierta y naranja la manga.
5. **Mamparos**: tocá sobre el perfil dónde está cada uno; tocá de nuevo para quitarlo. **Casillaje**: arrastrá un recuadro por cada estructura y corregí ancho y alto.
6. **Propulsión**: ver el punto siguiente.
7. Cargá la **Separación entre cuadernas**, dónde está la **Cuaderna 0** y desde dónde se numeran: con eso cada medición va sola a su lugar. Si la separación cambia a mitad del buque, cargá también desde qué cuaderna y cuánto mide.
#### Corregir la forma
- **Calcar**: elegí Quilla, Cubierta o Manga y repasá la línea del plano con el mouse o el dedo, entera o de a tramos. Lo calcado reemplaza a lo que había.
- **Estirar**: agarrá una línea de color de cualquier lado y llevala a su lugar. Con el plano cerca mueve un tramo corto; de lejos, uno largo.
- **Pegarse a las líneas** corrige el pulso con la línea del dibujo más cercana. Destildala si se pega a una que no es.
- **Ajustar solo al dibujo** vuelve a buscar las líneas. **Deshacer** y **Rehacer** guardan los últimos 40 pasos. **Empezar de nuevo** borra las marcas y vuelve a la forma del tipo de casco.

#### Moverse por el plano
Rueda o pellizco para acercar hacia donde apuntás, arrastrar para mover, y los botones **+**, **−**, **Girar**, **Ver perfil**, **Ver planta** y **Ver todo**. Mientras calcás o estirás, movelo con el botón derecho o con dos dedos.

El modelo es esquemático. Sirve para ubicar mediciones y no reemplaza al plano de formas.

### Propulsión, hélices y timones
- Si el plano es un PDF con rótulos (por ejemplo «azimutal», «bow thruster» o «timón de retroceso»), la app dibuja lo que dicen.
- **Buscarla en el plano con IA** envía a Cloudflare solo la parte sumergida del perfil. Dibuja únicamente lo que se distingue con claridad; si no, no dibuja nada. Lo que propone hay que confirmarlo con **Está bien**. Cuenta en el cupo de 40 fotos por día.
- A mano, en **Armar el buque**, **Propulsión**: tipo, cuántas, con o sin tobera, diámetro, distancia desde la popa y hélices transversales de proa y de popa. Tipos: hélice y timón convencional, timones de avance y retroceso, azimutales a popa (ASD), azimutales a proa (tractor), cicloidales (tipo Voith) e hidrojet. **No dibujar** la quita.
- En el plano, con **Estirar**, el círculo violeta corre la hélice a lo largo del buque.
- Las medidas son proporcionales al buque hasta que cargues las reales. En **Buque en 3D**, la casilla **Propulsión** la muestra u oculta.

### Moverse en el 3D
- Arrastrar gira alrededor de lo que tocás. También se puede mirar desde abajo.
- Botón derecho, `Shift` y arrastrar, o dos dedos: mover. Rueda o pellizco: acercar hacia el cursor o los dedos.
- Doble clic: ir a ese lugar. **Encuadrar** vuelve a mostrar todo el buque. Con el teclado: flechas, `+`, `-` y `0`.
- **Ver a través** muestra también los puntos del otro lado y los de adentro.

### Cargar un informe de espesores
1. Tocá **Cargar informe** y elegí el archivo: PDF, Excel (.xlsx), Word (.docx), CSV o una foto.
2. Poné la fecha y la empresa que midió.
3. Mirá las tablas: arriba de cada columna dice qué entendió la app. Corregí lo que esté mal. Entiende los formularios de IACS, con proa, popa, babor y estribor.
4. **Revisar las mediciones**: primero aparecen las que no cierran, por ejemplo si el desgaste que dice el informe no coincide con la cuenta.
5. **Guardar**. Los puntos que ya existían suman la medición a su historial.
El archivo original no queda guardado en la app: conservalo.

### Informes escaneados y fotos
Las hojas que son una imagen se leen con IA. Se envían a Cloudflare tal como están. Puede confundir números o saltear filas: compará con la hoja, que queda a la vista, antes de guardar. Cada hoja cuenta en el cupo de 40 fotos por día.

### Ubicar y corregir puntos
- El borde **punteado** quiere decir que el lugar se estimó con los datos del informe. **Ubicar** permite tocar el lugar exacto, y desde ahí queda fijo.
- **Agregar punto** carga una medición a mano: tocá el buque y completá los datos.
- **Unir con otro** junta dos puntos que son el mismo lugar con distinto nombre. **Editar** y **Borrar** están en la ficha del punto.

### Límites de desgaste y picaduras
- La clase se elige en Inspección, en «Con quién se controla». Para buques de menos de 90 m, la app usa: LR 30 % en chapa y 25 % en refuerzos; DNV 20 % y 25 %; ABS 25 % en cubierta, fondo, quilla, cinta y pantoque, y 30 % en el resto; BV 20 % en chapa, si el inspector acepta que la estructura es equivalente.
- Para otras sociedades, y si el buque solo tiene Prefectura, compara con una referencia: 20 % en chapa y 25 % en refuerzos. Pedile el límite al inspector y cargalo en **Límites**: manda sobre todo lo demás.
- **BIEN**: usó hasta el 75 % de lo admitido. **EN SEGUIMIENTO**: más del 75 %. **PASA EL LÍMITE**: queda menos del mínimo.
- Picaduras: la profundidad admitida baja cuanta más superficie está picada. Aislada, 35 % del espesor original; con la mitad de la superficie picada, 20 %. DNV usa su propia regla.

### Historial y ritmo de desgaste
Con dos campañas, o con una y el año de construcción cargado en Límites, calcula cuánto pierde por año y en cuánto tiempo llegaría al mínimo. Es una cuenta lineal: la corrosión real puede acelerarse. **Informe para imprimir** arma el resumen con las vistas del buque y la tabla.

## Esquema
Para cada zona dice cómo preparar la superficie, qué pintura, cuántas manos y qué espesor.
1. Elegí la zona o tocá **+ Zona**. También se crea desde una foto con **Crear zona a pintar**.
2. Cargá exposición, material, estado, superficie dañada, objetivo de duración, medio de preparación y aplicación.
3. En **Pintura existente** poné qué hay. Si es sintético, no se puede dar epoxi ni poliuretano encima: el solvente lo levanta.
4. Elegí el **Sistema** (epoxi o sintético) y las pinturas. El punto ● indica las que hay a bordo.
«Según norma» quiere decir que el espesor sale de una publicación. «Orientativo» hay que confirmarlo con el fabricante.

## Pinturas a bordo
- **Preparar la mezcla** calcula litros de parte A, parte B y diluyente, por superficie o por litros, y da los pasos, la vida de la mezcla y cuándo dar la mano siguiente.
- **Qué hay a bordo**: cargá los litros de cada pintura. **Agregar otra pintura** suma una propia con los datos de su ficha.
- Marcas incluidas: Jotun, International, Hempel, Sherwin Williams y Revesta.

## Plano y zonas
1. **Subir plano (PDF o imagen)** con el arreglo general.
2. **Escala**: tocá los extremos de una medida conocida, como la manga, y poné los metros.
3. **Proponer contorno**: tocá adentro de un recinto cerrado. O usá **Dibujar piso** y **Dibujar mamparo**, y **Terminar**.
4. **Elegir y corregir**: arrastrá los puntos; los chicos agregan uno nuevo.
Los daños de Inspección se ubican con **Ubicar en el plano**. Cambiar el plano borra las ubicaciones y las zonas dibujadas.

## Plan de trabajo
Reparte el trabajo en jornadas según personas, horas, días por semana, temperatura y equipos. Lo que se prepara recibe la primera mano el mismo día y cada mano espera su repintado. Los **Rendimientos** arrancan con supuestos: con los partes diarios la app mide el real y **Aplicar** lo usa.

## Avance diario
Un parte por día: qué se hizo en cada zona, m², personas, clima y fotos. Con temperatura y humedad avisa si no conviene pintar. El parte se puede ver como informe e imprimir. Lo cargado actualiza el avance de cada zona.
