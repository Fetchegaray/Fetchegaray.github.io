# SInt · Manual

## Empezar
**Nuevo placard** pregunta por el hueco, las puertas, la baulera y el material, y propone una distribución. Después se cambia todo desde **Hueco** y **Diseño**.
- **Abrir el ejemplo** muestra un placard armado para probar. No se guarda hasta que lo cambies.
- Lo que diseñás se guarda solo: arriba se ve la hora del último guardado. Con `Ctrl S` se guarda en el momento.
- El menú **Proyecto** tiene todo lo demás: nuevo, abrir otro, abrir un archivo, guardar una copia, cambiar el nombre, descargar y borrar.
- Lo borrado pasa a la **Papelera** y se puede recuperar.

## Medir el hueco
Son ocho medidas, tomadas parado de frente al placard:
- **Ancho:** al frente, al medio y al fondo.
- **Altura:** a la izquierda y a la derecha, del piso al techo. Si hay baulera, incluila.
- **Profundidad:** a la izquierda, al medio y a la derecha, de la pared del fondo al borde del frente.

Debajo de la profundidad se indica si **ya tiene descontados los rieles** de las puertas:
- **No, es el hueco completo:** la app descuenta lo que ocupan los rieles o las puertas.
- **Sí, es solo el interior:** no se descuenta nada y las puertas se dibujan por delante. Vale para las de abajo y las de la baulera.

La estructura se calcula con la menor de cada grupo, así entra aunque las paredes no estén a escuadra. Si la diferencia pasa de 10 mm, sale un aviso.

## Puertas
- **Corredizas:** se indica cuántas hojas y cuánta profundidad ocupan los rieles. Esa profundidad se descuenta del interior, salvo que el hueco se haya medido sin los rieles.
- **Rieles en 0:** se toma que la profundidad del hueco es solo la del interior. Las hojas se dibujan por delante con una medida de guía (90 mm, o más si la hoja es gruesa). Si después cargás la medida real, el interior no cambia.
- **Con bisagra:** se elige si la bisagra va en el marco o pared, o en el lateral del placard, el ángulo de apertura y la mano de cada hoja.
- Si la bisagra va en el lateral, la hoja abierta tapa un espesor. El **suplemento** corre los cajones para que salgan.
- **Medida de cada hoja (opcional):** si el placard ya tiene las puertas, cargá el alto y el ancho de una hoja; se toman todas iguales. Podés cargar uno solo: lo que queda vacío se calcula con el hueco. Las puertas propias de la baulera tienen los mismos campos.
- Con medida cargada, las corredizas se reparten de punta a punta y cambia lo que se superponen. Las de bisagra se dibujan juntas y centradas, o contra su bisagra si van en el lateral. Todas se apoyan abajo. Si no tapan el frente o no entran, sale un aviso.
- **Cortar también las puertas** las suma a la hoja de corte y a los materiales.

## Baulera
- Primero se indica cómo está la construcción: un solo hueco, o separado por una losa o estante de obra.
- Si es un solo hueco, se elige si la baulera queda **cerrada**, con un piso que la separa, o **comunicada** con el placard.
- Puede usar las mismas puertas del placard, tener las suyas (con bisagra, rebatibles o corredizas) o quedar a la vista.

## Material y color
Melamina, madera maciza, MDF enchapado, MDF para pintar, multilaminado fenólico u otro material. Los frentes y las puertas pueden llevar otro color.
- La **medida de la placa entera** define cuántas placas hacen falta. Cambia según la marca: confirmala con la carpintería.
- Los colores en pantalla son una guía. El tono final se elige con el muestrario.

## Diseñar arrastrando
- Arrastrá un elemento de la izquierda hasta la columna. También podés tocarlo y después tocar el dibujo.
- **División entera** separa columnas de piso a techo. **División parcial** divide solo el espacio donde la soltás, entre dos estantes. **Estante fijo** va sobre soportes. **Estante con corredera** sale hacia afuera. **Cajón** es uno solo y **Cajonera** son varios con tapa. **Espacio para colgar** lleva el caño para perchas.
- **División horizontal:** placa fija, de todo el fondo, que hace de techo o piso y da rigidez. Soltala en el borde de arriba de una división parcial para cubrir sus dos lados. Si no hay lugar, achica un espesor la división parcial o el espacio para colgar. Si la soltás sobre un estante fijo, lo convierte.
- **Soporte:** se pone de a uno, contra la cara de un panel. Elegí primero el **tipo** en Elementos: escuadra metálica, listón 20 × 20, tira de placa o perno. Después soltalo del lado que quieras:
  - **Debajo de una placa** (estante fijo, división horizontal, piso de la baulera o techo): la sostiene de ese lado y se mueve con ella. En un estante fijo reemplaza, de ese lado, al soporte general.
  - **Al pie de una división o un lateral**, cerca del piso: fija el panel, para que no se corra. Si no hay piso de madera va al piso de la habitación, con tornillo y taco. Ahí la tira de placa va acostada, de 60 mm de ancho. El perno solo sirve para sostener placas.
  - Tocá un soporte para cambiar el tipo o el largo, ponerlo igual del otro lado o quitarlo. En los del pie, **Repetir al pie de todas las divisiones** los pone en las dos caras de cada una, salvo en columnas con cajones al ras del piso. También se eligen tocando la división o el estante.
  - Una división sin soportes al pie lleva 2 escuadras en su cara derecha.
- **Elementos** queda abierto hasta que tocás su botón de nuevo.
- **Largo del soporte del estante fijo:** en **Hueco**, Estructura y herrajes, cuando elegís listón o soporte horizontal. Es la parte de la profundidad útil que ocupa, desde el fondo: con el 75 % queda escondido a la vista. El **alto** aparece solo si el placard lleva algún soporte horizontal.
- **Piso de la baulera:** en **Hueco**, Estructura y herrajes, hay un grupo para elegir el soporte de cada una de las tres paredes: la izquierda, la derecha y la del fondo. Los costados tienen las mismas opciones que los estantes fijos. Con listón o soporte horizontal se carga también el largo de cada uno. El de la **pared del fondo** va en tramos entre las divisiones y es el que baja el panceo, porque sostiene todo el borde de atrás. Si hace falta, un aviso lo recomienda y dice a cuánto baja la curva.
- El soporte refuerza el apoyo de las puntas. No acorta la luz: para que una placa larga se curve menos hace falta una división abajo o más espesor.
- **Estructura:** abajo de los elementos están el **lateral contra la pared**, el **piso del placard**, el **piso de la baulera** y el **techo** (el de la baulera, si hay). Ninguno es obligatorio: tocalo en el frente y elegí **Quitar**, o apretá `Supr`. Para volver a ponerlo, arrastralo. Los que ya están puestos se ven apagados.
- **Sin laterales** (frente empotrado): estantes, divisiones y tapas llegan hasta la pared, con la luz que se carga en **Hueco**, Holguras y ajustes finos. Lo que va a la pared se fija con tacos y ya está sumado en Materiales. Si de ese lado hay cajones o bandejas, conviene dejar el lateral: en una pared que no está a plomo la corredera se traba.
- Si quitás el piso de la baulera, queda comunicada con el placard. Lo que tenía adentro vuelve si lo ponés de nuevo.
- Para mover algo, arrastralo. Las manijas naranjas cambian el alto de cajones y espacios para colgar.
- Arrastrá una división para cambiar los anchos. Se engancha al centro y al borde de las puertas.
- **Alto de una división:** tocala y estirá las manijas naranjas de las puntas, o cargá a la derecha el alto y dónde empieza. Se detiene en los estantes para no cortarlos.
- Al acortar una división, los estantes y caños iguales que quedan afuera se unen en uno solo. Al alargarla, los estantes que atraviesa se parten en dos. Si algo no entra al unir, sale un aviso.
- Las columnas de una división parcial se numeran 3.1, 3.2 dentro de la columna 3.
- Todo se mueve de a 10 mm. Con `Shift`, de a 1 mm. Las flechas del teclado también mueven.
- Tocá una columna para igualar los anchos, repartir los estantes o vaciarla.

## Medir y cotas
- **Medir** toma dos puntos con el mouse, en 2D y en 3D, y se engancha a las esquinas. **Borrar medidas** las quita.
- **Cotas** muestra u oculta las medidas permanentes, que se actualizan mientras movés.

## Vista 3D y puertas
- **Girar:** arrastrá. Gira alrededor de la parte del mueble que tocás, y se puede mirar también desde abajo y desde atrás.
- **Mover:** botón derecho, `Shift` y arrastrar, o dos dedos. **Acercar:** la rueda va hacia el cursor y el pellizco hacia los dedos.
- **Doble clic** acerca a ese lugar, salvo sobre una puerta o un cajón. **Ajustar**, **De frente**, **Izquierda**, **Derecha** y **Atrás** acomodan la vista. Con el teclado, después de tocar el dibujo: flechas, `+`, `-` y `0`.
- Tocá una hoja o un cajón para abrirlo o cerrarlo. También hay controles para abrir todo de a poco.
- Lo que se toca se pinta de rojo y se indica qué choca con qué.
- En **Avisos** aparece lo que una puerta no deja abrir, aunque no lo pruebes en 3D.

## Iluminación
- **Activarla:** en la pantalla **Iluminación**, o con el botón **Luces** en Diseño. La app propone las luces y las actualiza cuando cambiás el placard.
- **Cómo propone:** en cada espacio prueba una tira debajo de la placa de arriba, tiras verticales contra los paneles o las dos cosas. Se queda con la de menor consumo que llega a 200 lux de promedio. Donde se cuelga ropa, las verticales van de los dos lados para que las prendas no se hagan sombra.
- **Qué iluminar:** todos los espacios o solo lo esencial (donde se cuelga y los espacios altos). También se eligen el color de la luz, la potencia, la tensión (12 o 24 V) y el lugar de la fuente.
- **Cambiarla a gusto:** en **Diseño**, vista de frente, arrastrá una luz a otro lugar u otra columna. En Elementos están la tira bajo placa, la tira vertical, el spot, el artefacto y el barral iluminado. Tocá una luz, en el frente o en el 3D, para cambiar el tipo, el largo, la potencia o la posición, o para quitarla.
- Apenas cambiás una luz, la iluminación queda a tu gusto y deja de seguir la propuesta. **Volver a la iluminación propuesta** la recupera. Si quitás la placa de la que cuelga una luz, la luz se va con ella.
- **En el 3D:** las luces se prenden al abrir las puertas. En la barra de abajo se puede elegir siempre prendidas o apagadas, y **Habitación a oscuras**. El botón **Luces** las muestra o las hace desaparecer. En la vista explosiva no se ven.
- **Interruptores de puerta:** va uno por hoja, en rosa en el dibujo. Puede ser sensor infrarrojo, pulsador o contacto magnético. La app los pone arriba, cerca del borde por donde se abre la hoja, y podés arrastrarlos: se enganchan a la placa o al panel más cercano. Sin puertas, se usa un sensor de movimiento o una llave táctil.
- **Qué prende cada puerta:** con **Todo**, cualquiera prende el conjunto. Con **Lo suyo**, cada hoja prende lo que tiene detrás; si dos hojas comparten una columna van juntas, y la baulera se prende con cualquiera.
- **Corredizas:** la hoja de adelante queda lejos del mueble. Si el sensor no llega, la app calcula un suplemento de madera para acercarlo.
- **Materiales eléctricos:** están en la misma pantalla, aparte de los demás materiales, con el plano y el esquema. Se bajan con **PDF de iluminación**.
- Los límites de fuentes, distribuidores y sensores son los habituales: confirmalos en la ficha de lo que compres. La conexión a 220 V la hace un electricista matriculado.

## Escuadras y soportes en los dibujos
El 3D, el frente, el corte lateral, la planta, el PDF y el DXF muestran todas las escuadras y los soportes: los que pone la app según lo elegido en Hueco y los puestos de a uno. En los planos, lo tapado por un estante o un cajón va en línea de trazos. Los tornillos y el tapacanto se ven en la vista explosiva.

## Vista explosiva
Separa las piezas y muestra con color el tapacanto, las correderas, las escuadras, los tornillos, los soportes, los caños y los tiradores, con cantidades. **Códigos** muestra u oculta el código de cada pieza. El mismo dibujo sale en el PDF y en el instructivo.

## Hoja de corte
- Acomoda las piezas en placas enteras con cortes de lado a lado, como trabaja la seccionadora.
- Tiene en cuenta el espesor de la sierra y el refilado de los bordes.
- La **distribución propuesta** prueba miles de combinaciones. Busca primero menos placas, después menos desperdicio y que lo que sobra quede en retazos grandes. No garantiza que sea la mejor posible. Si el diseño tiene veta, no gira las piezas.
- **Desperdicio** es lo que se va en la sierra, el refilado y las tiras de menos de 150 mm. Lo más grande se cuenta como retazo para guardar.
- En rojo se ven los lados con tapacanto. Tocá una pieza para elegirla y resaltar las iguales.
- **Acomodar a mano:** arrastrá una pieza dentro de la placa, a otra del mismo material o al recuadro de placa nueva. Se apoya sola en los bordes y en las otras piezas, con el espesor de la sierra en el medio. La línea verde muestra dónde queda. Si no hay lugar, vuelve a donde estaba. En el celular, primero tocá la pieza y después arrastrala.
- **Girar:** con la pieza elegida, tocá **Girar 90°** o apretá `R`, también mientras la arrastrás. Si a 90° no entra en la placa, pasa a 180°, que cambia de lado el tapacanto. A mano se puede girar aunque tenga veta: queda marcada como veta cruzada.
- **Volver a la distribución propuesta** descarta lo acomodado a mano en ese material. Con `Ctrl+Z` se recupera.
- Si una placa **no sale con cortes de lado a lado**, avisa: la seccionadora no la puede cortar así.
- Lo acomodado a mano se guarda con el placard y sale en el PDF, el DXF y los materiales. Si cambiás el diseño, lo que sigue entrando queda en su lugar y el resto se reubica con un aviso.

## Tapacanto
Suma los bordes que quedan a la vista, por color y por pieza, en metros lineales. A eso le agrega el desperdicio, que se cambia en Hoja de corte. Con tapacanto de 1 o 2 mm, las medidas de corte ya salen descontadas.

## Valor de las placas y costo
- En **Hoja de corte** se carga a mano el valor de cada placa entera. Con eso calcula el costo de las placas.
- Si falta el valor de alguna, avisa y muestra un total parcial. Si no hay ninguno, no calcula costo y todo lo demás sale igual.
- El valor queda atado al color y al espesor: si los cambiás, hay que cargar el de la placa nueva.
- El costo no incluye tapacanto, herrajes ni mano de obra. No sale en el PDF para la carpintería.

## Armado
Escribe las instrucciones para el placard que diseñaste, con un dibujo por paso, las piezas, los herrajes y las alturas para marcar. Los códigos son los de la hoja de corte.

## Exportar
- **PDF para la carpintería:** despiece, tapacanto, placas y materiales.
- **PDF de iluminación:** vista 3D, plano, esquema y materiales eléctricos.
- **PDF completo:** se eligen las partes.
- Todos los PDF llevan el encabezado naranja de SAppS en la primera hoja y el sello en el rótulo.
- **AutoCAD:** archivos DXF en milímetros reales y por capas, juntos en un .zip: planos, corte, modelo 3D armado y modelo explosivo.
- **Despiece para optimizador:** CSV con largo, ancho, cantidad, veta y cantos.
- **Proyecto:** archivo `.sapps`, cifrado, para guardar o pasar a otra persona. Lo abre cualquier empresa de SAppS que tenga esta app; con otros programas no se puede leer. Los `.json` de antes se siguen abriendo.

## Cómo calcula
- **Ancho de la estructura:** el menor ancho, menos la luz con cada pared. El interior descuenta el espesor de los laterales que estén puestos.
- **Profundidad útil:** la menor del hueco, menos la luz, el fondo y lo que ocupan las puertas.
- **Cajones:** 13 mm por lado para la corredera, y la corredera estándar más larga que entra.
- **Estantes:** la flecha es la de una viga apoyada en las puntas con carga repartida, 5·w·L⁴ / (384·E·I). Usa valores típicos de rigidez de cada material y avisa a partir de L/200. Es una estimación: no tiene en cuenta que el tablero cede con los años.
- **Piso de la baulera con soporte en la pared del fondo:** se calcula como una placa apoyada en las dos puntas y atrás, libre adelante. La curva que se informa es la del borde de adelante. Si el soporte no ocupa todo el largo, el beneficio se reduce en proporción.
- **Iluminación:** suma la luz directa de cada artefacto sobre el plano medio de lo guardado y el rebote según el color de la placa. Toma 100 lúmenes por watt y un difusor que deja pasar el 70 %. No cuenta la sombra de la ropa. La meta de 200 lux es la que da la norma europea EN 12464-1 para el frente de estanterías de depósito, tomada como referencia.
- **Fuente y cables:** la fuente lleva 20 % de reserva. La sección del cable se elige para no perder más del 3 % de la tensión, con el recorrido por el rincón del fondo.
- **Tornillos y tacos:** se cuentan los que se ven en la vista explosiva y se suma 10 %.
- **Barniz o esmalte:** 2 manos en ambas caras, a 10 m² por litro.
Antes de cortar, controlá con la carpintería la medida de placa, el espesor real y el descuento del tapacanto.

## Cuenta, usuarios y permisos
- Se entra por el **menú principal de SAppS** (https://fetchegaray.github.io/SApps/), con un solo ingreso para todas las apps. Si abrís el enlace directo sin haber ingresado, te lleva al menú.
- **← Menú** guarda lo pendiente y vuelve a la pantalla con todas tus apps. **Cerrar sesión**, arriba a la derecha (**Salir** en el celular), guarda y cierra la sesión.
- La app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».
- Si quedaron placares guardados en el navegador de cuando se podía usar sin ingresar, en **Cuenta** se suben a la empresa.
- Los módulos son **Diseño**, **Corte y materiales** y **Armado**. Sin Diseño se puede abrir y exportar, pero no cambiar.
- El titular o administrador de la empresa da de alta y de baja a su gente y reparte los módulos habilitados. Las empresas se manejan en la Consola master.
- Si dos personas cambian el mismo placard, la app avisa y deja elegir: nunca pisa los cambios sin preguntar.

## Teclas
`Ctrl Z` deshacer, `Ctrl Y` rehacer, `Ctrl D` duplicar, `Ctrl S` guardar, `Supr` quitar, `M` medir, `C` cotas, `2` vista de frente, `3` vista 3D, `F1` ayuda, `Esc` salir.
