# DistaCal · Manual

## Qué hace
Calcula distancias y tiempos de navegación entre puertos de todo el mundo, con la derrota en la carta.

## Ingresar, volver al menú y salir
- Se entra por el **menú principal de SAppS** (https://app.sapps.com.ar), con un solo ingreso para todas las apps: correo, contraseña y el código de 6 números del celular. El enlace directo a esta app lleva al menú si no ingresaste.
- **← Menú** guarda lo pendiente y vuelve a la pantalla con todas tus apps. **Cerrar sesión**, arriba a la derecha (**Salir** en el celular), guarda y cierra la sesión.
- La app se cierra después de 1 hora sin uso, con un aviso un minuto antes. La sesión no se puede recordar en el equipo. Si cerrás el navegador sin salir, la sesión se cierra sola al cumplirse esa hora. Tus sesiones abiertas se ven y se cierran desde el menú, en «Sesiones abiertas».

## Proyectos
- Arriba a la izquierda, el menú **Proyecto ▾** tiene todo: **Nuevo proyecto**, **Abrir otro proyecto**, **Abrir archivo**, **Guardar ahora**, **Guardar una copia**, **Cambiar nombre**, **Descargar a este equipo**, **Cerrar proyecto**, **Papelera** y **Borrar este proyecto**.
- **Se guarda solo** a los pocos segundos de cada cambio, en la base de tu empresa. También con el botón **Guardar** o `Ctrl+S`.
- **↶** deshace y **↷** rehace, también con `Ctrl+Z` y `Ctrl+Y`. Valen mientras el proyecto está abierto.
- **Descargar a este equipo** baja un archivo `.sapps`, cifrado, para guardarlo aparte o pasarlo a otra persona que use DistaCal. Con otros programas no se puede leer. **Abrir archivo** lo abre como un proyecto nuevo de tu empresa y no pisa ninguno.
- **Papelera** muestra los borrados y permite recuperarlos.
- La consulta rápida del inicio no se guarda sola: tocá **Armar un proyecto con esta ruta**.
- Si otra persona guardó el mismo proyecto mientras lo tenías abierto, la app avisa y deja elegir: abrir la otra versión o guardar la tuya como copia.

## Ayuda
- **Asistente:** responde con IA usando este manual, lo que fue aprendiendo y la pantalla que estás viendo. Hay un cupo de 60 preguntas por día y por persona.
- **Manual** se puede buscar por palabras. **Novedades** muestra qué cambió en cada versión. `F1` abre y cierra la ayuda.

## Cuenta, usuarios y permisos
- El titular o administrador de la empresa da de alta y de baja a su gente y reparte los módulos habilitados. Las empresas se manejan en la Consola master.
- Roles: **Titular** y **Administrador** manejan usuarios. **Proyectista** crea y cambia proyectos. **Lectura** solo mira.

## Consulta rápida
Está en la pantalla de inicio y no hace falta crear un proyecto.
1. Tocá **Desde** y **Hasta** para elegir los puertos. **⇄** los invierte.
2. Poné la **Velocidad** en nudos.
3. Muestra las millas náuticas, los días y horas de navegación y las horas en total.

**Armar un proyecto con esta ruta** la guarda para sumarle escalas, horarios e informe.

## Elegir un puerto
- **Buscador:** escribí parte del nombre, el país o el código internacional del puerto (por ejemplo ARBUE). No importan los acentos ni las mayúsculas.
- **Listas:** elegí el continente, el país y, en los países con muchos puertos, la zona. En Argentina primero aparecen las terminales de la planilla.
- **Otro punto:** abrí «Otro punto: coordenadas o carta» para escribir la latitud y la longitud, o marcar el lugar tocando la carta. Acepta «-34.97, -55.07» y «34°58' S 055°04' W».
- Son unos 3.500 puertos de todo el mundo.

## Ruta
1. **Elegir puerto de salida** y **Elegir puerto de llegada**. Con **+ Agregar parada** se suman escalas, hasta 20 en total.
2. Cargá la **Velocidad** de cada tramo, en nudos.
3. En las escalas podés cargar la **Estadía**, en horas.
4. En **Salida** poné la fecha y hora de zarpada. Con eso muestra a qué hora llega y sale de cada parada. Los horarios están en la hora de tu equipo, sin cambios de huso.

- **↑** sube una parada, **✕** la quita e **Invertir ruta** la da vuelta.
- **Total:** millas náuticas, días y horas de navegación, horas en total y, si hay escalas, el tiempo con estadías.
- **Ver todo** encuadra la ruta completa. **Señales náuticas** muestra u oculta boyas y faros.

### Profundidad de la derrota
- **En la carta:** la capa **Profundidad** pinta el agua por tramos de metros, con su referencia abajo a la izquierda. Al pasar el mouse dice cuánta agua hay ahí. Se prende y se apaga arriba a la derecha.
- **Perfil:** en el panel, debajo del total, está la profundidad a lo largo de toda la derrota, con la mínima y dónde cae. Al pasar por el perfil, un punto lo marca en la carta.
- **Calado** y **Agua bajo la quilla:** si los cargás, marca en rojo los sectores con menos agua que la suma de los dos y dice entre qué millas están.
- Los datos son de un relieve mundial público, con un detalle de unos 450 m y a nivel medio del mar. **No muestra** dragados, bajos chicos, cascos ni la marea. En ríos y canales suele no haber dato, o figura el fondo natural y no el dragado. Verificá siempre con la carta oficial.

### Cambiar la derrota a mano
Arrastrá la línea naranja en la carta y soltala donde quieras: queda un **punto de paso** celeste y la app recalcula. El punto se puede mover. Para quitarlo, tocalo. Puede haber hasta 12 por tramo y tienen que estar en el agua.

### Evitar canales y estrechos
En **Evitar** marcá los pasos que no querés usar: Panamá, Suez, Magallanes, Beagle, Malaca, Bab el-Mandeb (mar Rojo), Gibraltar, Canal de la Mancha, Ormuz, Torres, Kiel y Corinto. La app busca otro camino. Si no hay, avisa. El Canal de Corinto arranca marcado porque es muy angosto.

## De dónde sale la distancia
- **Planilla:** entre las terminales argentinas de la planilla operativa se usan las millas de esa planilla, revisada el 31/12/2026.
- **Calculada:** en los demás casos la app busca el camino más corto por agua, a unas 3 millas de la costa. En mar abierto usa el círculo máximo, que es la línea más corta sobre la esfera. En canales y ríos sigue el eje navegable.
- **Aproximada:** la carta no trae el acceso a uno de los puertos y esa parte se estima.
- Si agregás puntos de paso o evitás un canal, se usa siempre la distancia calculada.
- En los canales del Río de la Plata y el Paraná las millas salen de los kilómetros oficiales del río.

## Qué no tiene en cuenta
Al elegir el camino, la app no mira la profundidad: la muestra para que la revises. Tampoco tiene en cuenta el calado y la manga máximos de cada canal, dispositivos de separación de tráfico, corrientes, meteorología, hielo ni avisos a los navegantes. Tampoco practicaje ni esperas en los canales. Es un cálculo para planificar: la derrota definitiva la define el capitán con las cartas y publicaciones oficiales vigentes. Para elegir cuándo salir está App Meteo.

## Tabla de distancias
Muestra las distancias entre todos los puertos de una lista, de a pares, hasta 40.
- **+ Agregar puerto** suma uno. **Cargar un grupo de Argentina** agrega una zona completa o todas las terminales. **Vaciar** la limpia.
- **Mostrar:** millas náuticas o tiempo de navegación a la velocidad que pongas.
- **Bajar para Excel (CSV)** la descarga.
- La primera vez tarda unos segundos por cada par que no está en la planilla.

## Informe
- **PDF:** totales, carta con la derrota, tramos, horarios y los puntos de la derrota con rumbo y distancia. Se le cambia el título y se agrega el buque o el número de viaje en el subtítulo.
- Con **Profundidad mínima de cada tramo** suma esa tabla al PDF.
- **GPX:** ruta para cargar en el plotter o en el equipo de a bordo. Revisala punto por punto sobre la carta oficial antes de usarla.
- **KML:** para verla en un globo o mapa.
- **CSV:** tramos y horarios para Excel.
