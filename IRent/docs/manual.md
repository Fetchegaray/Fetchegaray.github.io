# IRent · Manual

## Qué hace
Alquileres mes a mes: liquidaciones, servicios, pagos y actualizaciones.

## Ingresar, volver al menú y salir
- Se entra por el **menú principal de SAppS** (https://app.sapps.com.ar/), con un solo ingreso para todas las apps: correo, contraseña y el código de 6 números del celular. El enlace directo a esta app lleva al menú si no ingresaste.
- **← Menú** guarda lo pendiente y vuelve a la pantalla con todas tus apps. **Cerrar sesión**, arriba a la derecha (**Salir** en el celular), guarda y cierra la sesión.
- La app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».

## Perfiles: dueños, administrador y honorarios
- En el inicio, **Perfiles** define cómo se usa la app: **Alquilo lo mío**, **Administro para otros** o **Las dos cosas**.
- Ahí se cargan los **dueños**, el **administrador**, los **datos para el pago** (alias, CBU), el **logo** de los PDF y la **firma** de los correos.
- Los **honorarios** pueden ser un porcentaje del alquiler cobrado, un porcentaje de todo lo cobrado o un monto fijo por mes, con o sin IVA. Son los de partida: en cada alquiler se pueden cambiar.
- Los perfiles son de toda la empresa. Cada alquiler guarda una copia: si cambiás un dato de un dueño, actualizalo también en los alquileres que ya existen, en **Contrato**.

## Inicio
- Muestra todos los alquileres: lo que hay para cobrar en el mes, lo vencido, los recibos que faltan y la próxima actualización.
- **Para hacer** junta lo urgente: pagos vencidos, importes sin cargar, liquidaciones sin mandar, actualizaciones, contratos por terminar y garantías por vencer. El botón lleva a la pantalla que corresponde.
- Con más de un dueño, arriba se elige cuál ver. **Exportar a Excel** baja el resumen de todos.
- **Borrar** manda el alquiler a la **Papelera**, de donde se puede recuperar.
- Si tu plan tiene un límite de alquileres, arriba dice cuántos llevás. Los que están en la papelera no cuentan; los terminados, sí. Antes de borrar uno terminado, bajalo en **Contrato** con **Descargar a este equipo (.sapps)** para conservarlo.

## Cargar un alquiler nuevo
**Ningún dato es obligatorio.** Podés dejar campos vacíos o usar una referencia en lugar de nombres y direcciones; sin dirección, queda como «Alquiler 1». Si falta un dato, alguna función puede no estar disponible: sin importe no hay alquiler en la liquidación, y sin correo hay que escribirlo al mandarla. Lo que cargues de más, incluidos los datos de otras personas, queda bajo tu responsabilidad, como dicen los términos de uso.

**+ Nuevo alquiler** abre un asistente de cinco pasos:
1. **Propiedad y personas:** dirección, locatario, locador, garantía y, si corresponde, administración.
2. **Contrato y valor:** fechas de inicio y fin, moneda, alquiler inicial, día de vencimiento, depósito e interés por mora.
3. **Actualización:** índice, cada cuánto y redondeo. Muestra cómo va quedando el alquiler.
4. **Servicios e impuestos:** quién paga cada cosa y cómo se cobra.
5. **Revisar y crear.** Después todo se puede corregir en **Contrato**.

### Meses que se cobran
- **Meses enteros:** cada mes se cobra completo. Si el contrato empieza del día 25 en adelante, el primer mes que se cobra es el siguiente; se puede cambiar.
- **Proporcional:** el primer y el último mes se cobran según los días.

### Quién paga y cómo se cobra
- **Locatario, se suma a la liquidación:** lo paga junto con el alquiler.
- **Locatario, lo paga directo:** lo paga al proveedor. La app controla el pago y el recibo.
- **Locatario, viene en las expensas:** no tiene fila propia en el mes, para no contarlo dos veces. Se ve como comentario debajo de **Expensas ordinarias**, en Mes y en la liquidación: el agua como «+ AYSA» y lo demás con su nombre.
- **Locador:** no se cobra, pero se puede seguir su pago.
- **Compartido:** se carga el total y se cobra el porcentaje del locatario.

## Guardado
- **Se guarda solo** a los pocos segundos de cada cambio, en la base de tu empresa. También con `Ctrl+S`.
- **↶** deshace el último cambio.
- Si otra persona guardó el mismo alquiler mientras lo tenías abierto, la app avisa y deja elegir: abrir la otra versión o guardar la tuya como copia.

## Mes
Con **‹** y **›** se cambia de mes. Cada fila es un concepto.
- **Importe:** se escribe cuando llega la factura. El alquiler se calcula solo, y debajo dice cómo: la última actualización, los índices y cuándo es la próxima. **Copiar importes del mes anterior** completa los vacíos para tener una estimación.
- **Pagado:** lo marca pagado con la fecha de hoy. La fecha se puede corregir.
- **Atrasado:** se marca solo si la fecha de pago es posterior a un vencimiento confirmado, y se puede cambiar a mano.
- **Factura:** **Subir factura** guarda la factura de la empresa y carga su vencimiento y su importe.
- **Recibo de pago:** **Subir recibo** guarda el comprobante y marca el pago con su fecha. La casilla sirve para anotar que lo tenés aunque no lo subas.
- Van PDF, fotos, Word y Excel de hasta 40 MB. Las fotos se achican solas. Con **+** se agrega otro archivo.
- Tocando el **nombre del concepto** se abre el detalle: varios pagos, otro vencimiento, nota, archivos y «Este mes no corresponde».
- **+ Otro concepto** agrega algo solo de ese mes, como un arreglo o una multa.

### De dónde salen los vencimientos
Debajo de cada fecha dice su origen:
- **De la factura:** la cargaste vos o la leyó la app. Es la única firme para luz, gas y agua, porque cambia todos los meses.
- **Calendario de AGIP:** ABL e Inmobiliario de la Ciudad de Buenos Aires usan el calendario oficial. Con el número de partida, la app sabe si es par o impar.
- **Estimado:** todavía no la cargaste. Toma el día del último mes cargado. Una fecha estimada nunca marca atraso ni vencido: pasada la fecha, el estado dice **Confirmar vencimiento**.
- Lo que se cobra en la liquidación vence junto con el alquiler; debajo se ve cuándo vence la factura.

### Cargar el vencimiento y el importe de una factura
- **Con el PDF:** en la columna **Factura**, tocá **Subir factura** y elegí la que te manda la empresa por correo. La app lee el vencimiento, el importe y el número de cliente, y abre una ventana para revisarlos. Confirmá con **Guardar la factura**.
- **Si no la puede leer,** la misma ventana lo avisa y deja cargar los datos a mano. Las fotos y los PDF escaneados no se leen. **Ver el archivo** lo abre en otra pestaña para copiarlos.
- **Si la fecha es de otro mes:** cuando está a más de dos meses y medio del mes abierto, en la factura o en el recibo, la app la muestra pero no la carga sola. Cambiá al mes que corresponde y subí el archivo ahí, o tocá **Usar esa fecha**.
- **Si ya pasó el primer vencimiento:** cuando la factura tiene dos, un cartel rojo lo avisa y la app carga la fecha y el importe del segundo. **Cargar el primero** lo deshace, por ejemplo si se pagó en término y subís la factura después. Si la subiste a tiempo y el primero pasa sin que se pague, el cartel aparece arriba en **Mes** con el botón **Cargar el segundo**.
- **Atraso con dos vencimientos:** pagar entre el primero y el segundo no cuenta como atraso. Cuenta desde el segundo.
- **Deuda de períodos anteriores:** si la factura la informa, debajo de la tabla del mes aparece por servicio el período, el número de factura, el vencimiento y el monto. No se suma a la liquidación. Si el total de la factura ya la incluye y la app lo detecta, podés tocar **Cargar solo lo de este mes**.
- **Consultar en…:** abre la página de la empresa y copia el número de cliente para pegarlo. La empresa puede pedir clave o un control contra robots, por eso la app no entra sola.
- **A mano:** escribí la fecha en la columna **Vence**.
- **Si la subiste como recibo por error:** tocá el nombre del concepto, después **Es una factura**, **Leer datos** y **Guardar**.
- La empresa y el número de cliente se cargan en el asistente o en **Contrato**, **Servicios**.

### Subir el recibo de un pago
En la columna **Recibo de pago**, tocá **Subir recibo**. Si es un PDF, la app lee la fecha, el importe y el número de operación. Revisalos y tocá **Guardar y marcar pagado**. Con **Solo guardar el recibo** queda el archivo sin tocar el pago. Si el importe es menor que lo que falta, el resto queda pendiente.

### Registrar lo que pagó el locatario
**Registrar pago** pide el monto y la fecha de la transferencia y lo reparte entre los conceptos de la liquidación.
- Si es **menos** que el total, queda tildado **Es un pago parcial** y lo que falta pasa como «Saldo» a la liquidación del mes siguiente. Si lo destildás, queda como deuda de ese mes.
- Si es **más**, la diferencia queda a favor del locatario y la app la ofrece para descontar.
- Si pagó tarde y el contrato prevé interés, ofrece sumarlo.

### Pago parcial de un solo concepto
Tildá **Parcial** en la fila, poné cuánto pagó y guardá: lo que falta pasa al mes siguiente.

### Factura que cruza dos meses
En el detalle del concepto, abrí **La factura cruza meses o se reparte por días**, cargá el total, los días a cargo y los días del período, y tocá **Calcular la parte**.

### Alquiler en dólares
Arriba aparece la **cotización del dólar**. La app propone el dólar minorista del Banco Central y se puede cambiar por la que diga el contrato. Se ven las dos monedas.

## Planilla
Todo el contrato en una tabla, con un color por situación: **verde**, a término; **amarillo**, pagó tarde o parcial; **rojo**, vencido; **azul**, falta pagar y no venció; **gris**, sin importe. Tocando un casillero se abre ese mes. Se exporta a **Excel** y a **PDF**.

## Liquidación
A la izquierda se ve la liquidación tal como sale en el PDF. A la derecha, los ajustes y el correo.

### Mostrar u ocultar cómo se calculó el alquiler
Debajo del título **Cómo se calculó el alquiler**, la casilla **Incluir en la liquidación** decide si ese texto sale en el PDF. Destildada, en la vista queda tachado y en el PDF no aparece. Vale para todos los meses de ese alquiler.

### Mostrarle al locatario la deuda de períodos anteriores
Si alguna factura del mes informa deuda, la liquidación muestra el título **Deuda de períodos anteriores** con la casilla **Incluir en la liquidación**. Viene destildada: el locatario la ve en el PDF solo si la tildás. Vale para ese mes y nunca incluye los servicios a cargo del locador.

### Comprobantes de los servicios que paga directo
La columna **Comprobante** dice **Enviado** si en **Mes** subiste el recibo o tildaste que lo tenés, y **Falta enviar** si no. El correo pide los que faltan, para que el locatario los mande apenas pague cada servicio, sin esperar al vencimiento.

### Descontar un monto a favor del locatario
En **A favor del locatario**, tocá **+ Descontar un monto**, poné el importe y, si querés, a qué corresponde. Se resta del total y sale en el PDF con el comentario. Si en un mes anterior pagó de más, aparece **Descontarlos**. Si el descuento es mayor que el total, el resto pasa al mes siguiente.

### Interés por mora
Si el mes anterior se pagó tarde y el contrato lo prevé, la app calcula el interés y pregunta: **Sumar a esta liquidación** o **No cobrarlo**. Nunca lo cobra sola.

### Deuda de meses anteriores
Si quedó algo impago, **Pasarla a esta liquidación** la suma como saldo.

### Mandar la liquidación
El correo se arma solo y se puede corregir antes de mandarlo. La app no envía nada por su cuenta.
- **Abrir en Outlook:** baja un borrador con los adjuntos puestos. Abrilo y envialo.
- **Abrir en Gmail:** abre el correo escrito y baja los adjuntos, porque Gmail no deja adjuntar solo. Arrastralos al correo.
- **WhatsApp:** en el celular comparte el mensaje con el PDF. En la computadora abre WhatsApp y baja el PDF.
- **Copiar texto** y **Bajar adjuntos:** para cualquier otro programa.

### Rendición al dueño
Con administración, **Rendición al dueño** muestra lo cobrado, menos los gastos que pagó la administración y los honorarios. Se tilda qué pagó la administración; lo demás se le transfiere al dueño.

## Actualizaciones
Muestra cada actualización con su cálculo.
- **IPC, los últimos publicados:** toma los últimos meses que ya salieron antes de la actualización. Ejemplo: trimestral en agosto, toma abril, mayo y junio. Es la opción de partida, porque permite liquidar antes del vencimiento.
- **IPC, los meses completos del período:** en agosto toma mayo, junio y julio. Julio sale a mitad de agosto: hasta entonces se cobra el valor anterior y la diferencia queda como saldo.
- **Solo meses dentro del contrato:** viene tildado. Deja afuera el IPC de los meses anteriores al inicio. Ejemplo: un contrato que empieza el 30 de enero y actualiza en mayo toma febrero y marzo, sin enero. El mes de inicio cuenta si el contrato empieza antes del día 25. Se cambia en **Contrato**, **Actualización**.
- Conviene no cambiar de una forma a la otra con el contrato en marcha: se puede saltear o repetir un mes.
- Vale lo que dice la cláusula del contrato.
- **ICL, UVA y CER:** usan el valor del día que se cumple el período, dividido por el del día de la actualización anterior.
- **Casa Propia, Salarios y Otro:** la app pide el porcentaje de aumento en cada actualización.
- Si falta un dato oficial, la app lo dice y no lo estima.
- **Poner otro valor** o **Cargar un valor acordado** reemplaza al calculado. Las actualizaciones siguientes parten de ese valor. **Volver al calculado** lo deshace.

## Resúmenes
- Totales, barras por mes, torta de gastos, atrasos por concepto y evolución del alquiler. Arriba se elige el período.
- Los atrasos cuentan lo que paga el locatario: cuántos, la demora promedio y el peor caso.
- Un saldo que pasa de un mes a otro no se cuenta dos veces en los totales.
- **Exportar a Excel** baja un libro con resumen, gráficos, importes por mes, detalle de pagos, actualizaciones y atrasos. **Bajar PDF** arma el resumen para mandar.

## Contrato
Permite corregir todos los datos del asistente.
- **Descargar a este equipo (.sapps)** baja el alquiler completo con sus comprobantes, cifrado. Se abre desde el inicio con **Abrir archivo .sapps**.

### Importar una planilla de Excel
**Importar planilla** lee un `.xlsx` armado por meses: el nombre del mes y, abajo, las columnas Concepto, Valor, Fecha de pago y Comprobante. Antes de importar muestra qué encontró, las fechas raras y los alquileres distintos a los calculados. Respeta lo que se cobró. Reemplaza lo que haya en esos meses y se puede deshacer.

### Cierre y depósito
1. En **Cierre y depósito**, poné la fecha de entrega.
2. Elegí la base: el mismo monto del depósito o el valor del último alquiler, según el contrato.
3. Con **+ Agregar**, cargá cada deducción con su motivo, monto y, si querés, fotos o presupuestos. **Sumar lo impago** trae las deudas.
4. La app muestra si se devuelve todo o cuánto queda. **Ver la hoja de cierre** arma el PDF para firmar.
5. **Cerrar el contrato** deja de contar los meses siguientes. Se puede **Reabrir**.

## Ayuda
- **Asistente:** responde con IA usando este manual, lo que fue aprendiendo y la pantalla que estás viendo. Hay un cupo de 60 preguntas por día y por persona.
- **Manual** se puede buscar por palabras. **Novedades** muestra qué cambió en cada versión. `F1` abre y cierra la ayuda.
- **Ayuda breve:** dejá el mouse quieto un momento sobre un campo o un botón y aparece para qué sirve. Se apaga con **Ayuda al pasar el mouse**, arriba en el panel de Ayuda.

## Cuenta, usuarios y permisos
- El titular o administrador de la empresa da de alta y de baja a su gente y reparte los módulos habilitados. Las empresas se manejan en la Consola master.
- Roles: **Titular** y **Administrador** manejan usuarios. **Proyectista** crea y cambia proyectos. **Lectura** solo mira.
