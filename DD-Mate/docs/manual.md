# DD Mate · Manual

## Qué hace
Paradas técnicas, diques secos y reparaciones: plan, bitácora, reportes diarios, costos e informe final.

## Ingresar, volver al menú y salir
- Se entra por el **menú principal de SAppS** (https://app.sapps.com.ar/), con un solo ingreso para todas las apps: correo, contraseña y el código de 6 números del celular. El enlace directo a esta app lleva al menú si no ingresaste.
- **← Menú** guarda lo pendiente y vuelve a la pantalla con todas tus apps. **Cerrar sesión**, arriba a la derecha (**Salir** en el celular), guarda y cierra la sesión.
- La app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».

## Proyectos
- Cada dique seco, parada técnica o reparación es un proyecto. **Nueva parada** pide el tipo, el buque, la identificación y las fechas. Se pueden copiar los talleres y el formato de los informes de otra parada.
- **Herramienta anterior:** en Nueva parada, **Elegir archivos** lee el reporte `.html` del Configurador, con sus tareas, talleres y fechas. Si exportaste los avances, elegí también el `.json`.
- **Papelera** muestra las borradas y permite recuperarlas. **Borrar del todo** borra también sus fotos y archivos.
- **↶**, o `Ctrl+Z`, deshace el último cambio. No deshace lo que se quita de la bitácora.
- **Se guarda solo** a los pocos segundos de cada cambio, en la base de tu empresa. También con `Ctrl+S`.
- El celular y la PC se pueden usar a la vez: la bitácora se combina sola y lo demás se actualiza al volver a la app.
- Si otra persona guardó el mismo proyecto mientras lo tenías abierto, la app avisa y deja elegir: abrir la otra versión o guardar la tuya como copia.

## Ayuda
- **Asistente:** responde con IA usando este manual, lo que fue aprendiendo y la pantalla que estás viendo. Hay un cupo de 60 preguntas por día y por persona.
- **Manual** se puede buscar por palabras. **Novedades** muestra qué cambió en cada versión. `F1` abre y cierra la ayuda.

## Cuenta, usuarios y permisos
- El titular o administrador de la empresa da de alta y de baja a su gente y reparte los módulos habilitados. Las empresas se manejan en la Consola master.
- Roles: **Titular** y **Administrador** manejan usuarios. **Proyectista** crea y cambia proyectos. **Lectura** solo mira.

## Parada
Datos generales, talleres, tareas y formato de los informes.

### Talleres y tareas
- **Talleres y responsables:** se agregan con su nombre. **A la vez** es cuántas tareas puede hacer ese taller al mismo tiempo. Con 1, el Gantt las pone una detrás de otra.
- **Agregar tarea** suma un renglón: descripción, taller y días. Se pueden usar medios días. Sin duración, cuenta como 1 día.
- **Pegar una lista** acepta tareas copiadas de Excel, con las columnas tarea, taller y días, o escritas «tarea - taller - días». Los talleres nuevos se crean solos.
- **Espera a** marca qué tareas tienen que terminar antes. Si se atrasa una, las que la esperan se corren.
- **Archivos** abre las órdenes de compra, las facturas y los informes de esa tarea.
- **Finalización con extensión** se carga si la parada se alarga. **Dar por terminada** fija la fecha real de cierre.

### Formato de los informes
- Es propio de cada proyecto. **Logo**, **Foto de la carátula**, **Carátula propia** (PDF o imagen que reemplaza la de la app) y **Hoja membretada** (PDF o imagen que va de fondo en todas las hojas).
- También la empresa, los títulos, el encabezado, el pie, el color, la letra y la firma. En los textos se puede usar {buque}, {tipo}, {identificacion}, {lugar}, {empresa} y {fecha}.
- Si tu formato está en Word, guardalo como PDF y subilo como hoja membretada. Con los márgenes superior e inferior se ajusta el lugar para el texto.
- **Ver una hoja de muestra** abre un PDF de prueba.
- Si no cargás nada, los informes salen con el formato de SAppS: banda naranja en la primera hoja o en la carátula y línea naranja al pie. El logo va sobre la banda y el color elegido reemplaza al naranja. Con hoja membretada no se dibuja la banda. Una carátula propia queda como la subiste.

## Gantt
Se arma solo con las tareas, los talleres, las duraciones y lo que cada una espera. Cuenta días corridos, con sábados, domingos y feriados.
- **Mover:** arrastrá la barra. Queda fijada en ese día, con un punto. **Volver a automático** la suelta. Una tarea nunca empieza antes de que termine la que espera.
- **Duración:** arrastrá el borde derecho. En el celular, primero tocá la barra para elegirla.
- **Reacomodar todo** suelta todas las barras fijadas.
- **Con el avance real:** las tareas empezadas toman las fechas cargadas en Avance, las atrasadas llegan hasta hoy y las que no empezaron no pueden quedar en el pasado. Si se destilda, muestra solo el plan.
- **Plan original:** es una foto del plan para comparar. Se guarda al iniciar la bitácora o con **Fijar como plan original**, y se ve como una línea gris debajo de cada barra.
- Línea roja: finalización programada. Amarilla: con extensión. Azul: hoy. Un borde rojo en la barra avisa que lleva más días de los estimados o que se superpone con otra del mismo taller.
- **PDF** arma el Gantt en hojas apaisadas.

## Avance
Es la pantalla del reporte original: estado, porcentaje y nota de cada trabajo, el avance general y los días de parada.
- Los cambios quedan en el **día elegido** arriba. Para completar un día anterior, elegilo con las flechas o con la fecha.
- **Finalizado** pasa a 100 % y **Pendiente** a 0 %.
- Pasada la fecha de finalización, muestra los días excedidos y, si hay extensión, los que restan.

## Bitácora
- **Iniciar bitácora hoy** toma la fecha del día. Si no coincide con el inicio previsto, ofrece correr las fechas de la parada con la misma duración.
- **Sacar foto** abre la cámara. **Subir fotos** toma varias de la galería. **Nota** es solo texto. **Informe** suma PDF, Word, Excel o imágenes. En la PC también se pueden soltar archivos sobre la pantalla.
- Cada entrada queda en su día y con su hora. Elegile la tarea, para que aparezca con ella en los informes. **Otro día** la cambia de fecha.
- **Sin señal** se puede seguir cargando con la app abierta: queda en el teléfono y sube sola cuando vuelve la conexión. El cartel de arriba dice si está todo subido. Para abrir la app hace falta conexión.
- Las fotos se achican al subirlas, para que ocupen poco. Un archivo puede pesar hasta 40 MB. No van videos.

## Reporte del día
- **Proponer texto** junta las notas de la bitácora de ese día, ordenadas por tarea, y los avances. Se puede corregir y completar.
- **Fotos:** arrastralas desde la bitácora hasta el lugar del informe donde las quieras, o tocá **+**. Con el dedo, mantené apretado y después arrastrá. A cada una se le pone nombre y comentario.
- Con los puntos de la izquierda se cambia el orden de textos y fotos. **✕** saca la foto del informe, no de la bitácora.
- **Ver PDF** abre el reporte con el formato del proyecto. **Ver texto del correo** muestra el texto plano.

### Enviar por correo
- **Preparar envío** deja elegir qué va: el PDF, las fotos sueltas y los informes del día. **Sin el PDF, el texto completo va siempre en el cuerpo**, igual que en la herramienta original. Con el PDF va una presentación corta, y se puede sumar el texto completo. El cuerpo se puede corregir ahí mismo.
- **Abrir en Outlook** baja un borrador `.eml` con destinatarios, texto y adjuntos: abrilo, revisalo y envialo. Algunas versiones del Outlook nuevo no muestran los adjuntos: en ese caso usá **Copiar texto** y **Bajar adjuntos**.
- **Abrir en Gmail** abre el correo escrito y baja los adjuntos para arrastrarlos.
- **Compartir desde el celular** pasa el texto y los adjuntos a la app de correo.
- La app no envía sola: siempre lo mandás vos.

## Costos
- En **Archivos** de cada trabajo se adjuntan órdenes de compra, facturas e informes. De las órdenes y las facturas se carga el número, la fecha y el monto. Puede haber varias.
- **Previsto** es la suma de las órdenes de compra. **Facturado** es la suma de las facturas. **Desvío** es la diferencia.
- Si falta la factura, o si marcás **Todavía falta facturar una parte**, se proyecta el valor de la orden de compra.
- **Tolerancia:** es un porcentaje sobre el total previsto. Arranca en 10 %; en diques secos lo habitual es reservar entre 10 y 15 %. Se cambia en cada proyecto.
- **Otra moneda:** elegila en el documento y cargá su cotización. Sin cotización, ese monto no se suma y la app avisa.
- **Gastos generales** son los que no corresponden a una tarea, como varada, estadía o energía.
- Cargá todo con IVA o todo sin IVA, para que la comparación sirva.
- **Informe financiero** arma un PDF con los desvíos por trabajo y por taller. Puede llevar al final las órdenes y las facturas.

## Informe final
Un solo PDF con carátula, índice, resumen, Gantt previsto y real, trabajos por taller con sus fotos, novedades de cada día, conclusiones y anexos.
- Los días sin reporte armado toman las notas de la bitácora.
- **Contenido:** se elige qué secciones van. Costos viene apagado.
- **Anexos:** informes de talleres, del astillero, fojas del libro de inspecciones de Prefectura, informes de la sociedad de clasificación y otros. Se suman solos los informes cargados en las tareas y en la bitácora. Se cambia el título, el grupo y el orden, y se destildan los que no van.
- Los PDF y las imágenes quedan dentro del informe, con sus hojas originales. Los PDF protegidos entran como imagen. Los Word, los Excel y los PDF con contraseña solo se mencionan: van por separado.
- **Fotos:** son las de los reportes diarios. Tocá una para sacarla o volver a ponerla.
