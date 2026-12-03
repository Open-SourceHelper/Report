# Cierre técnico TB2 — 2 de diciembre de 2026

- Frontend: [7ccca8f](https://github.com/Open-SourceHelper/Frontend-Application/commit/7ccca8f848867933b03113ec388924b309e39e06), en `master` y `develop`. **85 pruebas correctas y compilación de producción correcta**.
- Backend: [d549eab](https://github.com/Open-SourceHelper/Backend-Application/commit/d549eab6d9ea891312ca76cb2fb73e634c791f0b), en `main` y `develop`. **43 pruebas correctas y BUILD SUCCESS**. El cambio de esta entrega traduce la documentación; conserva contratos, IAM y permisos.
- Landing: [30ccece](https://github.com/Open-SourceHelper/Landing-Page/commit/30ccece2b169e032f90de0e5df4765b024f3f7fc), en `main` y `develop`. Se conservan la sección del equipo y sus imágenes.
- **57 solicitudes HTTP locales correctas**, sobre H2 aislada en memoria: [transcripción saneada](tb2-local-http-2026-12-02.json).
- **8 comprobaciones públicas correctas**, sin crear cuentas ni modificar pacientes en PostgreSQL: [respuestas HTTP](tb2-public-http-2026-12-02.json).
- Render confirmó ambos despliegues **live**. El navegador mostró el acceso bilingüe, el regreso a la landing y Swagger público. La consulta de datos sin sesión devuelve 401.
- [Versiones, suites, estados de despliegue y manifiesto de capturas](tb2-review-2026-12-02.json).

El recorrido local comprobó la búsqueda externa de pictogramas por actividad, la selección explícita y su guardado en una rutina autorizada. También se revisaron plantillas de pautas, pacientes vinculados, historial y calendario. Las diez capturas nuevas identifican su entorno en 5.2.4.5; las 62 figuras anteriores se conservan.

La interfaz comienza en inglés cuando no hay preferencia guardada y conserva español mediante el selector. Los registros escritos por usuarios mantienen su contenido original. ARASAAC utiliza licencia CC BY-NC-SA con atribución y uso académico no comercial. Las consultas externas envían términos generales de actividades y no credenciales ni datos del niño.

Se conserva el aviso de tamaño CSS BC05 y los mensajes NG0101 preexistentes de algunos montajes de pruebas; las suites y compilaciones terminan correctamente. El recorrido de navegador revisado no registró errores de consola. El plan Free y sus tiempos de arranque permanecen sin cambios.

Los registros siguientes conservan las revisiones anteriores.

---
# Registro anterior BC04 — 2 de diciembre de 2026

Frontend publicado en `master` y `develop`: `3e0134319a31ac1e53c5f3a91745ce997f1def2f`. Fuente de aplicación probada: `953b76ca7de33443d439e01844463c789a8a5b61`; el commit posterior solo incorpora documentación y evidencia. Backend sin modificaciones: `d0b8cc7f5f647af2a8e68ea0c388d7000fed238a`, en `main` y `develop`.

- **77 pruebas frontend correctas** y compilación de producción correcta. Permanece el aviso CSS anterior de BC05 (7.54 kB bajo el límite bloqueante de 8 kB). El [registro detallado](guideline-templates-2026-12-02.json) distingue los mensajes NG0101 preexistentes del entorno de pruebas de los resultados del recorrido de navegador.
- Se repitieron **57 solicitudes HTTP correctas** en H2 aislada: [transcripción saneada](template-local-http-2026-12-02.json). Las 43 pruebas backend de la verificación inicial de este día corresponden al mismo commit, sin repetir Maven por este cambio exclusivo de frontend.
- Navegador local: selección de plantilla, edición, confirmación profesional, guardado DRAFT, recarga conservando el borrador y publicación separada; una consulta familiar posterior recuperó el contenido exacto publicado. No hubo errores de consola en esta página ni escrituras de prueba en PostgreSQL de Render.
- Render confirmó **live**, despliegue `dep-dc89r8gu01pc73ed11d0`. El archivo BC04 publicado coincide por SHA-256 con la compilación local probada: [registro del despliegue](template-deployment-2026-12-02.json).
- **Ocho comprobaciones públicas correctas** tras el arranque: salud, OpenAPI, Swagger, rechazo 401 de datos protegidos, frontend, configuración de API y privacidad de la landing. [Respuestas verificadas](public-http-templates-2026-12-02.json). Los dos intentos anteriores agotaron 60 segundos mientras el servicio gratuito iniciaba; el log confirmó inicio en 130 segundos. No se cambió el plan ni se añadió un proceso para mantenerlo despierto.

Las tres plantillas de BC04 son bases editables para redactar pautas, no tratamientos clínicamente validados ni recomendaciones automáticas. Se muestra el nombre del paciente, se confirma reemplazar texto existente y se exige revisión antes de guardar. Los endpoints existentes mantienen borrador y publicación como acciones separadas, con autorización IAM. No hacen falta nuevas variables, tablas ni servicios de Render.

Los registros siguientes son antecedentes de revisiones previas.

---
# Registro anterior — verificación inicial del 2 de diciembre de 2026

Backend: `d0b8cc7f5f647af2a8e68ea0c388d7000fed238a`, compartido por `main` y `develop`. Frontend: `e9e37eef58c6e12b660613ec477a52587e42ad04`, compartido por `master` y `develop`. Son los commits comprobados y los que Render identifica como live.

- Backend: **43 pruebas correctas y BUILD SUCCESS**, JDK 27 con objetivo Java 21.
- Frontend: **70 pruebas correctas y compilación de producción correcta**. Permanece el aviso CSS BC05 de 7.54 kB, bajo el límite bloqueante de 8 kB.
- **57 solicitudes HTTP locales correctas** sobre el JAR, con H2 aislada en memoria: [transcripción saneada](local-http-2026-12-02.json).
- [Resumen de versiones y suites](review-2026-12-02.json).
- API pública: salud, OpenAPI y Swagger respondieron 200; consulta de niños sin sesión devolvió 401. No se crearon ni modificaron cuentas en PostgreSQL.
- Render: backend `dep-dc7fc4ajnfac739upe10` y frontend `dep-dc88s6uk1f9s73a0sq00`, ambos live.

Los cambios recientes incorporan sugerencias editables de nombres de rutinas y actividades, selección e identificación de pacientes en alertas, pruebas BC03 con IAM y fondo blanco compartido. La comparación del backend frente al código restaurado muestra cambios nuevos de pruebas y documentación; sus clases de aplicación se conservan.

La simplificación adicional del historial por rol y las plantillas seleccionables de pautas siguen siendo propuestas **no implementadas**. Las guías generales existentes y las pautas individuales con borrador/publicación conservan su funcionamiento. Crear un perfil infantil no autoriza automáticamente a un psicólogo: la familia debe asignarlo al perfil concreto.

El registro que sigue corresponde a una revisión anterior.

---
# Registro técnico anterior — 29 de noviembre de 2026

Fecha: **29 de noviembre de 2026, America/Lima**. Los archivos JSON conservan el instante UTC de cada comprobación.

## Versión publicada y comprobada

- Backend: [d555367](https://github.com/Open-SourceHelper/Backend-Application/commit/d5553670e23ebe1d60aed9d0777228f11e9f0f92), en `main` y `develop`. Render confirmó **live**, despliegue `dep-dc66ngjbc2fs73bjso0g`. La fuente probada es [5933f4c](https://github.com/Open-SourceHelper/Backend-Application/commit/5933f4c92c9a8b282e6860afaeed47efdfd7547a); el commit posterior solo incorpora evidencias.
- Frontend: [2ef2161](https://github.com/Open-SourceHelper/Frontend-Application/commit/2ef216173475fcba60ea33f2c65747ece6ed2e98), en `master` y `develop`. Render confirmó **live**, despliegue `dep-dc6821i9lscs7386dibg`.
- Landing: [77c3475](https://github.com/Open-SourceHelper/Landing-Page/commit/77c3475e69903afd0d859ea2629fe2aa99184b19), en `main` y `develop`. [GitHub Pages terminó correctamente](https://github.com/Open-SourceHelper/Landing-Page/actions/runs/46287218911). Se actualizó privacidad en ES/EN para describir la edición del perfil personal.

[Registro estructurado de despliegues](deployments.json). Se comprobaron estados terminales y respuestas del servicio; no se considera suficiente el push o la compilación.

## Swagger público y conexión de la web

Las [ocho comprobaciones públicas](public-http.json), reproducibles con `node scripts/verify-public.mjs`, verificaron:

- [Salud de API y base](https://backend-application-csvx.onrender.com/health) → 200 con `{"status":"ok"}`.
- [Swagger](https://backend-application-csvx.onrender.com/swagger-ui/index.html) y [OpenAPI](https://backend-application-csvx.onrender.com/v3/api-docs) → 200, documentación sin cuenta. El contrato final expone **54 rutas** e incluye edición de cuenta, filtros, evidencia y PDF. Usa servidor relativo `/` y JWT para datos protegidos.
- Consulta de niños y exportación de historial sin sesión → 401. Swagger público no equivale a datos infantiles públicos.
- [Frontend](https://frontend-application-1.onrender.com/login) → 200; `kinemo-runtime.json` apunta a `https://backend-application-csvx.onrender.com`.
- Privacidad de [la landing](https://open-sourcehelper.github.io/Landing-Page/privacy.html) → 200, describe Mi perfil actualizado.

Son consultas públicas de lectura: no se crearon ni modificaron cuentas en PostgreSQL. El archivo [database-schema.json](database-schema.json) conserva una comprobación de metadatos: la tabla de evidencia existe y su contenido se almacena como `bytea`. No contiene filas de pacientes ni claves de conexión. El arranque del servicio gratuito tarda y las comprobaciones finales se realizan después de su inicio.

## Pruebas locales de la versión entregada

- Backend: `mvn -B verify`, **41 pruebas; 0 fallos, errores u omitidas; BUILD SUCCESS**. JDK 27, objetivo Java 21; Docker declara JRE 21.
- Frontend: `npm test -- --watch=false --browsers=ChromeHeadless`, **64 pruebas correctas**, y `npm run build` correcto. Persisten avisos CSS BC03 (4.32 kB) y BC05 (7.54 kB), ambos bajo el límite bloqueante de 8 kB.
- [Resumen backend y ejecución frontend anterior](https://github.com/Open-SourceHelper/Backend-Application/blob/d5553670e23ebe1d60aed9d0777228f11e9f0f92/docs/evidence/test-results.json).
- [Explicación y reproducción técnica](https://github.com/Open-SourceHelper/Backend-Application/blob/d5553670e23ebe1d60aed9d0777228f11e9f0f92/docs/release-verification.md).
- [57 solicitudes HTTP reales saneadas](https://github.com/Open-SourceHelper/Backend-Application/blob/d5553670e23ebe1d60aed9d0777228f11e9f0f92/docs/evidence/local-http.json), sobre el JAR con H2 aislada en memoria; [reproductor restringido a localhost](https://github.com/Open-SourceHelper/Backend-Application/blob/d5553670e23ebe1d60aed9d0777228f11e9f0f92/scripts/verify-http.mjs).

El recorrido registra los tres roles, crea un niño, invita al cuidador, asigna al profesional, configura una rutina y su temporizador, simula una alerta, la atiende y cierra, registra un episodio, comenta, revisa, filtra, adjunta/consulta/retira una imagen y exporta un PDF. Comprueba además rechazo de duplicados, datos inválidos, acceso ajeno, eliminación no autorizada, retirada del profesional y revocación del JWT. Las credenciales están ocultas en la transcripción.

La persistencia se comprueba entre solicitudes en H2. No se presenta como una nueva escritura ni prueba de reinicio de PostgreSQL. Se comprobó en interfaz local el ingreso, la edición y confirmación del perfil, el filtro y el detalle con evidencia, además de guardar una observación después de filtrar: la búsqueda se reinicia y aparece el nuevo registro, sin errores en la consola. Se revisó visualmente el PDF generado.

## Guías, autorizaciones y publicación de pautas

BC04 incluye tres guías generales de uso: organizar una rutina visual, consultar pautas compartidas y registrar una observación. Se instalan sin duplicar ni sobrescribir contenido existente, y se consultan con autorización sobre el perfil seleccionado. Las instrucciones individuales permanecen en las pautas clínicas. El cuidador acepta invitaciones; la familia autoriza directamente a cuentas registradas de psicología y puede retirar su acceso. La pauta se guarda como borrador y solo se comparte tras Publicar pauta. Se verificaron estos permisos y transiciones en el recorrido HTTP.

La inicialización del catálogo no crea cuentas, pacientes ni asignaciones. Se confirmó en PostgreSQL la presencia de las tres guías publicadas: [consulta de verificación](practical-guides.json).

## Funciones completadas en esta actualización

- **US21 / BC01:** actualizar nombres, apellidos y teléfono de la cuenta autenticada. El correo y el rol permanecen sin cambios.
- **US33 / BC05:** evidencia visual privada por episodio, guardada en base de datos. Cinco PNG/JPEG de hasta 2 MB y 12 megapíxeles. Se valida y recodifica la imagen; el psicólogo asignado puede verla y familia/autor autorizado pueden retirarla según permisos.
- **US35 y US45 / BC05:** filtros por fechas inclusivas, tipo, intensidad y revisión, aplicados en el servidor antes de paginar; rango invertido → 400, sin coincidencias → colección vacía.
- **US36 / BC05:** PDF para el psicólogo asignado con los mismos filtros REST, máximo 1000 episodios por descarga; rango mayor → 422. Muestra fechas UTC y no incorpora imágenes ni diagnóstico automático.
- **US31 / BC04:** aviso visual o sonido suave del temporizador. Requiere mantener la página abierta y habilitar el sonido en el navegador; conserva aviso visual si no puede emitir audio. No es una alarma del sistema con la aplicación cerrada.

Los cinco contextos IAM, perfiles/red, alertas, orientaciones/rutinas e historial permanecen integrados. El calendario muestra episodios, no citas. La pulsera sigue siendo simulada y los avisos de crisis son internos. Los módulos previos de pagos/reportes con JSON Server son antecedentes, fuera del flujo IAM publicado.

## Acciones del autor y rendimiento de entrada

La interfaz solo muestra Editar, Publicar y Archivar al profesional autor de la pauta; el servidor conserva su autorización independiente. Se verificó el caso de dos profesionales vinculados al mismo niño.

El ingreso normal deja de consultar los perfiles antes de abrir una pantalla que ya los consulta; la pantalla inicial obtiene y selecciona los perfiles autorizados. El historial IAM evita consultas previas repetidas y sigue rechazando los datos si el servidor devuelve 401/403. Al abrir el formulario de ingreso se envía una sola solicitud de salud para iniciar antes un servicio suspendido; se cancela al abandonar la pantalla. No es un proceso periódico.

[Resultados de las 64 pruebas y mediciones](https://github.com/Open-SourceHelper/Frontend-Application/blob/2ef216173475fcba60ea33f2c65747ece6ed2e98/docs/evidence/entry-performance.json). La compilación de producción pasó. El backend no se modificó: continúa en d555367. Los resultados anteriores de 41 pruebas backend y 57 solicitudes HTTP siguen vinculados a esa versión.

Con el backend activo, una consulta de salud respondió en 383 ms y tres solicitudes de autenticación rechazadas con datos de prueba tardaron 3993, 2294 y 2002 ms. No son mediciones de inicio de sesión válido de extremo a extremo ni garantías. Render Free suspende el servicio por inactividad; eliminar esa suspensión requiere una instancia siempre activa. No se ha activado un plan de pago ni se ha reducido la protección de contraseñas. Referencias: [Render Free](https://render.com/docs/free) y [cómputo Java](https://render.com/hosting/java).

## Alcance técnico de la entrega

Por decisión del equipo, **US20 recuperación de contraseña por correo** y **US49 proveedor externo de notificaciones de crisis** quedan aplazadas. No se afirma cierre de todo el Product Backlog ni integración de sensores físicos.
