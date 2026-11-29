# Verificación de la versión entregada

Fecha: **28 de noviembre de 2026, America/Lima**. Los registros JSON conservan también el instante con su zona; las marcas UTC del 29 de noviembre corresponden a la noche del 28 en Lima.

## Versiones y publicación comprobadas

- Backend: [d69ea7e](https://github.com/Open-SourceHelper/Backend-Application/commit/d69ea7eed620c26b2c2cf7437f8d0cd1f9e8196f), en `main` y `develop`. Render confirmó **live**, despliegue `dep-dc5pu860tbcc73eh8urg`.
- Frontend: [9fd595d](https://github.com/Open-SourceHelper/Frontend-Application/commit/9fd595d8aa59f72a22594edd5448c1fdc867212f), en `master` y `develop`. Render confirmó **live**, despliegue `dep-dc5pu8bbc2fs73b78nrg`.
- Landing: [7f16ad2](https://github.com/Open-SourceHelper/Landing-Page/commit/7f16ad2bd6a6d8b2babb398c2d2f4c3ad5c9e776), en `main` y `develop`. [GitHub Pages terminó correctamente](https://github.com/Open-SourceHelper/Landing-Page/actions/runs/46221573253).

[Registro estructurado de despliegues](deployments.json). No se interpreta un push o una compilación como publicación completada: se comprobaron el estado final y las respuestas del servicio.

## Swagger y solicitudes públicas

- [Swagger UI](https://backend-application-csvx.onrender.com/swagger-ui/index.html) → **HTTP 200**, sin cuenta.
- [OpenAPI](https://backend-application-csvx.onrender.com/v3/api-docs) → **HTTP 200**, título `Kinemo API`, licencia MIT, servidor relativo `/`, JWT y los cinco contextos descritos. El contrato expone 50 rutas.
- [Salud](https://backend-application-csvx.onrender.com/health) → **HTTP 200** con `{"status":"ok"}`. Este endpoint ejecuta una consulta de comprobación a la base configurada.
- GET `/api/v1/children` sin sesión → **HTTP 401**. La documentación pública no da acceso anónimo a datos infantiles.
- [Frontend](https://frontend-application-1.onrender.com/login) → **HTTP 200**. Su configuración pública apunta a `https://backend-application-csvx.onrender.com`.
- [Landing](https://open-sourcehelper.github.io/Landing-Page/) → **HTTP 200**, texto de cuentas propias; sin anuncio de demo de solo lectura ni enlaces a planes.

[Respuestas y tiempos medidos](public-http.json). Son consultas públicas de lectura; no se crearon ni modificaron cuentas en PostgreSQL durante esta actualización.

La primera comprobación durante el despliegue tuvo tiempos de espera en salud, OpenAPI y Swagger. Se conserva [ese intento inicial](public-http-initial.json). Después del arranque y del estado live se repitieron las consultas y respondieron correctamente. No se oculta la demora inicial ni se promete disponibilidad inmediata en el plan Free.

## Pruebas ejecutadas y relación con el código

- Backend: `mvn -B clean verify`, **37 pruebas, 0 fallos, 0 errores, 0 omitidas; BUILD SUCCESS**, JAR generado. Fuente evaluada [620dc9b](https://github.com/Open-SourceHelper/Backend-Application/commit/620dc9b822ea90444d316c543841a0a39dbc14fa). El commit publicado posterior agrega documentos y el reproductor; se comprobó que no cambia `src` ni `pom.xml` frente a la fuente evaluada.
- Frontend: **48 pruebas correctas** con ChromeHeadless y compilación de producción correcta, sobre el mismo commit `9fd595d` publicado. Persisten dos avisos CSS de BC03 y BC05, bajo el límite que bloquea la compilación.
- [Resumen por suite y comandos](https://github.com/Open-SourceHelper/Backend-Application/blob/d69ea7eed620c26b2c2cf7437f8d0cd1f9e8196f/docs/evidence/test-results.json).
- [Explicación y reproducción de las verificaciones](https://github.com/Open-SourceHelper/Backend-Application/blob/d69ea7eed620c26b2c2cf7437f8d0cd1f9e8196f/docs/release-verification.md).

La verificación local del backend se ejecutó con JDK 27 y objetivo Java 21; el Dockerfile de Render declara Java 21. Se documentan ambos entornos y no se presenta el entorno local como idéntico a Render.

## Recorrido HTTP reproducible de los cinco contextos

Se verificaron **33 solicitudes** sobre el JAR, con **H2 aislada en memoria** y cuentas ficticias. [Transcripción completa, sin contraseñas ni JWT](https://github.com/Open-SourceHelper/Backend-Application/blob/d69ea7eed620c26b2c2cf7437f8d0cd1f9e8196f/docs/evidence/local-http.json). [Reproductor restringido a localhost](https://github.com/Open-SourceHelper/Backend-Application/blob/d69ea7eed620c26b2c2cf7437f8d0cd1f9e8196f/scripts/verify-http.mjs).

1. Registro de familia, cuidador y psicólogo → 201; inicio de sesión → 200. Correo duplicado → 409, datos inválidos → 400, contraseña incorrecta → 401.
2. La familia registra un perfil → 201. El cuidador sin vínculo no puede consultarlo → 403. Invitación → 201; aceptación y autorización del psicólogo → 204.
3. Creación de rutina → 201; actividad completada → 200.
4. Alerta de pulsera **simulada** → 201; duplicado abierto → 409; atención y cierre → 200.
5. Episodio asociado a alerta cerrada → 201; comentario, revisión profesional y lectura posterior → 200. La revisión se conserva al volver a consultar.
6. Retirar al profesional → 204; su consulta posterior → 403. Cerrar sesión → 204; reutilizar el token → 401.

Este recorrido comprueba guardado y lectura entre solicitudes en H2. No se presenta como una nueva prueba de escritura o reinicio de PostgreSQL. Las consultas a Render se identifican por separado en el apartado anterior.

## Landing y consistencia de la versión

Se revisó la landing corregida en navegador de escritorio y a 390 × 844: el contenido se adapta sin desbordamiento horizontal. Se comprobó el cambio ES/EN y los destinos de registro, inicio de sesión y vinculaciones. Se sustituyó la captura del prototipo por una representación del flujo familia–cuidador–psicología, sin pacientes inventados presentados como datos actuales.

Se actualizaron ayuda, descripción técnica de privacidad y términos de alcance: cuentas propias, tres roles, ausencia de verificación del buzón y de acreditación profesional, y ausencia de cobros. La revisión de estos textos describe el funcionamiento y no certifica cumplimiento legal.

## Alcance funcional vigente

- BC01: registro, autenticación, sesiones, consulta de la cuenta y cierre de sesión.
- BC02: perfiles infantiles y clínicos, invitaciones, miembros, permisos y revocación.
- BC03: SOS, atención, cierre, avisos internos, eventos de pulsera simulada y revisión profesional.
- BC04: pacientes vinculados, pautas, guías, rutinas, actividades, temporizador y apoyos visuales de actividades.
- BC05: registro guiado, episodios, comentarios, pendientes, revisión y calendario de episodios.

**Pendiente:** US20 recuperación de contraseña; US21 edición del perfil personal; US33 evidencia visual de episodios; US36 PDF de historial; US49 proveedor externo de notificaciones. **Parcial:** US31 aviso sonoro del temporizador y US35/US45 filtros completos del historial y contrato REST. No hay pulsera física, detección médica, SMS/correo/push ni módulo de citas.

Los módulos anteriores de reportes y pagos con JSON Server permanecen como antecedentes, fuera del flujo IAM publicado. No se cuentan como contextos adicionales de esta versión.

## Evidencia académica que esta verificación no sustituye

El acta y capacidad del sprint, Story Points y responsables, criterios de aceptación firmados, fichas y grabaciones de entrevistas, hallazgos heurísticos, PR/revisiones por integrante, About-the-Product, About-the-Team y retrospectiva deben respaldarse con material real del equipo. Esta actualización no inventa entrevistas, videos ni aceptaciones para marcar esos apartados como terminados.
