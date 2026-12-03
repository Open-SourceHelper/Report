<p align="center">
  <img src="NeuroSync/assets/cover/logo-upc.png" alt="Logo UPC" width="60">
</p>

<p align="center">
  <strong>Universidad Peruana de Ciencias Aplicadas</strong><br>
  <strong>Carrera de Ingeniería de Software</strong>
</p>

<p align="center">
  <strong>1ASI0729</strong><br>
  <strong>Desarrollo de Aplicaciones Open Source</strong><br>
  NRC<br>
  <strong>7793</strong>
</p>

<h1 align="center">Informe del Trabajo Final</h1>

<p align="center">
  Docente<br>
  <strong>Ivan Robles Fernández</strong>
</p>

<p align="center">
  Equipo<br>
  <strong>NeuroSync</strong><br>
  Proyecto<br>
  <strong>Kinemo</strong>
</p>

<p align="center">
  <strong>Integrantes</strong><br>
  Huamanchumo Chicchon, Felipe Marcelo — u20241b932<br>
  Vilchez Vite, Gabriel Alejandro — u202416903<br>
  Flores Chavez, Fabricio — u202212327<br>
  Okuhama Diaz, Matthew Shinko — u202419311<br>
  Trigoso Garrido, Cristian Joseph — u202318865
</p>

<p align="center">
  <strong>Período 202620</strong><br>
  <strong>Diciembre de 2026</strong>
</p>


La versión actual integra cinco bounded contexts con cuentas IAM: BC01 Identidad y acceso, BC02 Perfil infantil y red de cuidado, BC03 Alertas de crisis, BC04 Orientaciones y rutinas, BC05 Historial de episodios. Angular consume Spring Boot y el despliegue guarda los registros en PostgreSQL. Localmente se utiliza H2 en disco. El prototipo anterior con JSON Server se conserva como antecedente y no constituye el backend de los flujos IAM actuales.

- [Aplicación con registro e inicio de sesión](https://frontend-application-1.onrender.com/login).
- [Landing publicada](https://open-sourcehelper.github.io/Landing-Page/).
- [Swagger público](https://backend-application-csvx.onrender.com/swagger-ui/index.html), [OpenAPI](https://backend-application-csvx.onrender.com/v3/api-docs) y [salud de API y base](https://backend-application-csvx.onrender.com/health).
- [Evidencia verificable de la entrega](evidence/current-release.md): commits, entorno de ejecución, resultados de pruebas y respuestas HTTP, sin credenciales publicadas.

Las cuentas nuevas empiezan sin pacientes. La familia crea el perfil e invita al cuidador o autoriza al psicólogo. El calendario representa episodios, no citas. Las notificaciones son internas y la pulsera es simulada; no hay sensores físicos ni proveedor externo de mensajes.

Se completaron US21 (edición de nombres, apellidos y teléfono de la cuenta), US33 (evidencia visual privada por episodio), US36 (PDF del historial para el psicólogo asignado), US31 (modo visual o sonido suave del temporizador) y US35/US45 (filtros REST y de interfaz por fechas, tipo, intensidad y revisión).

BC04 incorpora tres plantillas seleccionables para redactar pautas: organización de una rutina, anticipación de un cambio de actividad y seguimiento de observaciones. El profesional identifica al paciente, adapta el texto y confirma su revisión antes de guardar un borrador; Publicar pauta continúa siendo una acción separada. Son estructuras de redacción, no tratamientos validados ni recomendaciones clínicas automáticas. La escritura manual sigue disponible. [Verificación de esta mejora](evidence/guideline-templates-2026-12-02.json).

Por decisión del equipo, quedan aplazadas US20 (recuperación de contraseña por correo) y US49 (proveedor externo de notificaciones de crisis). No hay sensores físicos ni módulo de citas. El catálogo de BC04 incluye tres guías generales de uso; las recomendaciones individuales permanecen en las pautas clínicas. Las invitaciones pendientes corresponden a cuidadores; la autorización del psicólogo es directa por la familia. Los avisos del temporizador requieren mantener la página abierta y habilitar el sonido en el navegador. El PDF admite hasta 1000 episodios por descarga y las imágenes tienen límites de formato, tamaño y cantidad; se detallan en la evidencia técnica.

## Registro de Versiones del Informe

| Versión | Fecha    | Autor                                | Descripción de modificación |
|---------|----------|--------------------------------------|-----------------------------|
| AV1     | 4/20/26  | Felipe Marcelo Huamanchumo Chicchon  |                             |
| AV2 | 27/11/2026 | Equipo NeuroSync (revisión documental) | Actualización del capítulo IV, trazabilidad del informe y repositorio del backend. |
| AV2 — actualización técnica | 28/11/2026 | Integración técnica NeuroSync | Versión IAM, cinco contextos, alcance real y evidencias ejecutadas enlazadas a los commits entregados. |
| AV2 — funciones de seguimiento | 29/11/2026 | Integración técnica NeuroSync | Edición del perfil, filtros REST, evidencia visual, PDF y avisos del temporizador; evidencias técnicas actualizadas. |
| TB2 — cierre técnico | 02/12/2026 | NeuroSync — Team Leader Fabricio Flores Chavez | Sprint 4, capturas y pruebas reproducibles, idiomas, catálogo externo, documentación y materiales de presentación. |

## Project Report Collaboration Insights

El equipo conserva el informe y sus figuras en [Open-SourceHelper/Report](https://github.com/Open-SourceHelper/Report). Las ramas de introducción, requisitos, diseño e implementación reflejan la división por capítulos. El [historial de main](https://github.com/Open-SourceHelper/Report/commits/main/) permite consultar cada modificación y su autor. La [vista de contribuciones](https://github.com/Open-SourceHelper/Report/graphs/contributors) reúne las estadísticas del repositorio.


Para TB2 se preservaron las correcciones de portada, imágenes y diagramas del equipo antes de integrar las evidencias finales. El README y los capítulos separados reúnen la misma información. El historial conserva los aportes y permite consultar la evolución del proyecto y la participación de sus integrantes.

## Contenido

- [Capítulo I: Introducción](#capítulo-i-introducción)
    - [1.1. Startup Profile](#11-startup-profile)
        - [1.1.1. Descripción de la Startup](#111-descripción-de-la-startup)
        - [1.1.2. Perfiles de integrantes del equipo](#112-perfiles-de-integrantes-del-equipo)
    - [1.2. Solution Profile](#12-solution-profile)
        - [1.2.1 Antecedentes y problemática](#121-antecedentes-y-problemática)
        - [1.2.2 Lean UX Process](#122-lean-ux-process)
            - [1.2.2.1. Lean UX Problem Statements](#1221-lean-ux-problem-statements)
            - [1.2.2.2. Lean UX Assumptions](#1222-lean-ux-assumptions)
            - [1.2.2.3. Lean UX Hypothesis Statements](#1223-lean-ux-hypothesis-statements)
            - [1.2.2.4. Lean UX Canvas](#1224-lean-ux-canvas)
    - [1.3. Segmentos objetivo](#13-segmentos-objetivo)
- [Capítulo II: Requirements Elicitation & Analysis](#capítulo-ii-requirements-elicitation--analysis)
    - [2.1. Competidores](#21-competidores)
        - [2.1.1. Análisis competitivo](#211-análisis-competitivo)
        - [2.1.2. Estrategias y tácticas frente a competidores](#212-estrategias-y-tácticas-frente-a-competidores)
    - [2.2. Entrevistas](#22-entrevistas)
        - [2.2.1. Diseño de entrevistas](#221-diseño-de-entrevistas)
        - [2.2.2. Registro de entrevistas](#222-registro-de-entrevistas)
        - [2.2.3. Análisis de entrevistas](#223-análisis-de-entrevistas)
    - [2.3. Needfinding](#23-needfinding)
        - [2.3.1. User Personas](#231-user-personas)
        - [2.3.2. User Task Matrix](#232-user-task-matrix)
        - [2.3.3. User Journey Mapping](#233-user-journey-mapping)
        - [2.3.4. Empathy Mapping](#234-empathy-mapping)
    - [2.4. Big Picture Event Storming](#24-big-picture-event-storming)
    - [2.5 Ubiquitous Language](#25-ubiquitous-language)
- [Capítulo III: Requirements Specification](#capítulo-iii-requirements-specification)
    - [3.1. User Stories](#31-user-stories)
    - [3.2. Impact Mapping](#32-impact-mapping)
    - [3.3. Product Backlog](#33-product-backlog)
- [Capítulo IV: Product Design](#capítulo-iv-product-design)
    - [4.1. Style Guidelines](#41-style-guidelines)
        - [4.1.1. General Style Guidelines](#411-general-style-guidelines)
        - [4.1.2. Web Style Guidelines](#412-web-style-guidelines)
    - [4.2. Information Architecture](#42-information-architecture)
        - [4.2.1. Organization Systems](#421-organization-systems)
        - [4.2.2. Labeling Systems](#422-labeling-systems)
        - [4.2.3. SEO Tags and Meta Tags](#423-seo-tags-and-meta-tags)
        - [4.2.4. Searching Systems](#424-searching-systems)
        - [4.2.5. Navigation Systems](#425-navigation-systems)
    - [4.3. Landing Page UI Design](#43-landing-page-ui-design)
        - [4.3.1. Landing Page Wireframe](#431-landing-page-wireframe)
        - [4.3.2. Landing Page Mock-up](#432-landing-page-mock-up)
    - [4.4. Web Applications UX/UI Design](#44-web-applications-uxui-design)
        - [4.4.1. Web Applications Wireframes](#441-web-applications-wireframes)
        - [4.4.2. Web Applications Mock-ups](#442-web-applications-mock-ups)
        - [4.4.3. Web Applications User Flow Diagrams](#443-web-applications-user-flow-diagrams)
    - [4.5. Web Applications Prototyping](#45-web-applications-prototyping)
    - [4.6. Domain-Driven Software Architecture](#46-domain-driven-software-architecture)
        - [4.6.1. Design-Level Event Storming](#461-design-level-event-storming)
        - [4.6.2. Software Architecture Context Diagram](#462-software-architecture-context-diagram)
        - [4.6.3. Software Architecture Container Diagrams](#463-software-architecture-container-diagrams)
        - [4.6.4. Software Architecture Components Diagrams](#464-software-architecture-components-diagrams)
    - [4.7. Software Object-Oriented Design](#47-software-object-oriented-design)
        - [4.7.1. Class Diagrams](#471-class-diagrams)
    - [4.8. Database Design](#48-database-design)
        - [4.8.1. Database Diagrams](#481-database-diagrams)
- [Capítulo V: Product Implementation, Validation & Deployment](#capítulo-v-product-implementation-validation--deployment)
    - [5.1. Software Configuration Management](#51-software-configuration-management)
        - [5.1.1. Software Development Environment Configuration](#511-software-development-environment-configuration)
        - [5.1.2. Source Code Management](#512-source-code-management)
        - [5.1.3. Source Code Style Guide & Conventions](#513-source-code-style-guide--conventions)
    - [5.2. Landing Page, Services & Applications Implementation](#52-landing-page-services--applications-implementation)
        - [5.2.1. Sprint 1](#521-sprint-1)
            - [5.2.1.1. Sprint Planning 1](#5211-sprint-planning-1)
            - [5.2.1.2. Aspect Leaders and Collaborators](#5212-aspect-leaders-and-collaborators)
            - [5.2.1.3. Sprint Backlog 1](#5213-sprint-backlog-1)
            - [5.2.1.4. Development Evidence for Sprint Review](#5214-development-evidence-for-sprint-review)
            - [5.2.1.5. Execution Evidence for Sprint Review](#5215-execution-evidence-for-sprint-review)
            - [5.2.1.6. Services Documentation Evidence for Sprint Review](#5216-services-documentation-evidence-for-sprint-review)
            - [5.2.1.7. Software Deployment Evidence for Sprint Review](#5217-software-deployment-evidence-for-sprint-review)
            - [5.2.1.8. Team Collaboration Insights during Sprint](#5218-team-collaboration-insights-during-sprint)
        - [5.2.2. Sprint 2](#522-sprint-2)
            - [5.2.2.1. Sprint Planning 2](#5221-sprint-planning-2)
            - [5.2.2.2. Aspect Leaders and Collaborators](#5222-aspect-leaders-and-collaborators)
            - [5.2.2.3. Sprint Backlog 2](#5223-sprint-backlog-2)
            - [5.2.2.4. Development Evidence for Sprint Review](#5224-development-evidence-for-sprint-review)
            - [5.2.2.5. Execution Evidence for Sprint Review](#5225-execution-evidence-for-sprint-review)
            - [5.2.2.6. Services Documentation Evidence for Sprint Review](#5226-services-documentation-evidence-for-sprint-review)
            - [5.2.2.7. Software Deployment Evidence for Sprint Review](#5227-software-deployment-evidence-for-sprint-review)
            - [5.2.2.8. Team Collaboration Insights during Sprint](#5228-team-collaboration-insights-during-sprint)
    - [5.2.3. Sprint 3 — versión actual](#523-sprint-3-av2)
        - [5.2.4 Sprint 4 (TB2)](#524-sprint-4-tb2)
            - [Sprint Planning 4](#5241-sprint-planning-4)
            - [Aspect Leaders and Collaborators](#5242-aspect-leaders-and-collaborators)
            - [Sprint Backlog 4](#5243-sprint-backlog-4)
            - [Development Evidence](#5244-development-evidence-for-sprint-review)
            - [Execution Evidence](#5245-execution-evidence-for-sprint-review)
            - [Services Documentation](#5246-services-documentation-evidence-for-sprint-review)
            - [Software Deployment](#5247-software-deployment-evidence-for-sprint-review)
            - [Team Collaboration](#5248-team-collaboration-insights-during-sprint)
    - [5.4 Video About-the-Product](#54-video-about-the-product)
    - [5.3. Validation Interviews](#53-validation-interviews)

- [Evidencia técnica de la entrega](evidence/current-release.md)
- [Conclusiones](#conclusiones)
- [Bibliografía](#bibliografía)
- [Anexos](#anexos)


## Student Outcome

**ABET – EAC - Student Outcome 5**

**Capacidad de comunicarse efectivamente con un rango de audiencias.**

En el siguiente cuadro se describen las acciones realizadas y las conclusiones obtenidas durante el desarrollo del proyecto NeuroSync – Kinemo, las cuales permiten evidenciar el cumplimiento del Student Outcome 5.

| Criterio específico                                                         | Acciones realizadas                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Conclusiones                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|-----------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Comunica oralmente con efectividad a diferentes rangos de audiencia.**    | **Huamanchumo Chicchon, Felipe Marcelo**<br><br>**AV1:** Participé en la comunicación y coordinación con los integrantes del equipo durante el desarrollo del Capítulo I y las secciones de entrevistas del Capítulo II. Compartí información sobre la problemática, los segmentos objetivo y los resultados de las entrevistas para contribuir a una comprensión común de las necesidades de los usuarios de Kinemo.<br><br>**TB1:** Participé en la coordinación de las actividades relacionadas con la implementación frontend de los Bounded Contexts 3 (Care Network) y 7, comunicando los avances y las correcciones realizadas en las funcionalidades y en el reporte del proyecto.<br><br>**Vilchez Vite, Gabriel Alejandro**<br><br>**AV1:** Colabore en la comunicación y coordinación con mis compañeros de equipo durante el desarrollo del Capítulo I y II. Al mismo tiempo, compartí la información que recopile con mis compañeros.<br><br>**TB1:** Colaboré con el desarrollo del Frontend, especificamente con el BC "Child Profile & Care Network Managment", y me comunique con mi equipo durante cada avance.<br><br>**AV2:** Colaboré con el desarrollo del backend, especificamente con el BC "Child Profile & Care Network Managment", y me comunique con mi equipo durante cada avance, al mismo tiempo, mi grupo y yo nos comunicamos acerca de las actualizaciones del reporte y del frontend.<br><br>**Trigoso Garrido, Cristian Joseph**<br><br>**AV1:** Participé en la coordinación del  desarrollo del Capítulo II y las secciones de entrevistas. Compartí información sobre la problemática, los segmentos objetivo y los resultados de las entrevistas para contribuir al proycto de Kinemo.<br><br>**TB1:** Realice la implementación frontend de los Bounded Contexts 5 y 6, comunicando los avances y las correcciones realizadas en las funcionalidades y en el reporte del proyecto.<br><br>**AV2:** Realice las lecciones de java, colaboré con el desarrollo del backend 4 y aporte en el mejoramiento del fronted, y relice entrevistas.<br><br>**Okuhama Diaz, Matthew Shinko**<br><br>**Trabajo complementario de Open Source (NRC 7793):** Grabé y publiqué las lecciones [1: ¿Qué es Java y la Programación?](https://youtu.be/Y8xFMt5QvDI) y [6: Consejos y próximos pasos](https://youtu.be/YZpjWOAo50Y) del curso de Java de NeuroSync. En la primera expliqué los conceptos iniciales a una audiencia sin experiencia; en la última cerré el curso con recomendaciones para seguir practicando. Adapté el lenguaje y el ritmo para estudiantes de 12 a 17 años. | **AV1:** Fortalecí mis habilidades de comunicación oral al compartir ideas y resultados de investigación con los integrantes del equipo, facilitando la coordinación y comprensión de los objetivos del proyecto.<br><br>**TB1:** Mejoré mi capacidad para comunicar avances técnicos y explicar las funcionalidades desarrolladas, contribuyendo a una mejor organización y coordinación del trabajo en equipo.<br><br>**Okuhama Diaz, Matthew Shinko**: Adapté la explicación oral al nivel de quienes están empezando: presenté Java con un ejemplo breve y cerré con pasos concretos para practicar de forma autónoma. |
| **Comunica por escrito con efectividad a diferentes rangos de audiencia.**  | **Huamanchumo Chicchon, Felipe Marcelo**<br><br>**AV1:** Desarrollé el Capítulo I del informe, incluyendo la descripción de la startup, los perfiles del equipo, los antecedentes y la problemática, el proceso Lean UX y los segmentos objetivo. Asimismo, elaboré las secciones correspondientes al diseño, registro y análisis de entrevistas del Capítulo II. También participé en la elaboración del diagrama de base de datos, representando las entidades y relaciones necesarias para la solución propuesta.<br><br>**TB1:** Desarrollé funcionalidades frontend de los Bounded Contexts 3 (Care Network) y 7, siguiendo la estructura y arquitectura establecida para el proyecto. Además, realicé correcciones y actualizaciones en el reporte, incorporando y organizando información en formato Markdown, mejorando la redacción y manteniendo la coherencia de la documentación con el desarrollo de la aplicación.<br><br>**Vilchez Vite, Gabriel Alejandro**<br><br>**AV1:** Desarrollé el Capítulo I del informe, colaboré con el desarrollo del Lean UX Canvas. Asimismo, ayude durante el registro de entrevistas.<br><br>**TB1:** Desarrollé funcionalidades frontend del Bounded Context "Child Profile & Care Network Managment", siguiendo la estructura y arquitectura establecida para el proyecto. Además, realicé correcciones y actualizaciones en el reporte.<br><br>**AV2:** Colaboré con el desarrollo del backend del Bounded Context "Child Profile & Care Network Managment", siguiendo la estructura y arquitectura establecida para el proyecto. Además, realicé correcciones y actualizaciones en el reporte.<br><br>**Trigoso Garrido, Cristian Joseph**<br><br>**AV1:** Participé en la redacción del Capítulo II y las secciones de entrevistas, comunicando de forma clara la problemática, los segmentos objetivo y los resultados obtenidos. Adapté la información para facilitar su comprensión por parte del equipo y los lectores del informe de Kinemo.<br><br>**TB1:** Documenté los avances y las correcciones de la implementación frontend de los Bounded Contexts 5 y 6. Comuniqué por escrito los aspectos técnicos al equipo y expliqué las funcionalidades en el reporte con un lenguaje comprensible para los evaluadores.<br><br>**AV2:** Elaboré material escrito para las lecciones de Java y documenté mis aportes al backend del Bounded Context 4 y las mejoras del frontend. También redacté preguntas y registré respuestas de entrevistas, utilizando un lenguaje adecuado para los participantes y organizando los resultados para el equipo y los evaluadores.<br><br>**Flores Chavez, Fabricio:**<br><br>**AV1:** Se realizo mejoras en el even storming y tambien diagramas de contexto, contendores y componentes, tambien modifico ciertos puntos en en el informe.<br><br>**TB1:** Realizó los even storming, todo los de diagramas hasta contenedores, realizó bounded context 4 y 8 y delplego el frontend en la web.<br><br>**AV2:** Realizo el backend y front, las conecciones entre si, desplegue el front y backen render, tambien verificaion de los end points.<br><br>**Okuhama Diaz, Matthew Shinko**<br><br>**Landing de Kinemo:** Implementé la [página inicial en HTML, CSS y JavaScript](https://github.com/Open-SourceHelper/Landing-Page/commit/29a44a59dd8384667548234231fa3e43510f268f) para presentar la propuesta de valor a familias, cuidadores y profesionales.<br><br>**TB1 — Frontend y documentación:** Implementé el [módulo Angular de observaciones y crisis](https://github.com/Open-SourceHelper/Frontend-Application/commit/e15dac185ee8356fb571990e063a7e81c12c54a2) con registro, filtros de historial, comentarios y enlaces de evidencia. El prototipo lo identificaba como BC06; es antecedente del BC05 vigente, Observation & Crisis History Management. Documenté en [5.2.2.6](https://github.com/Open-SourceHelper/Report/commit/c2efe7e7) las rutas de JSON Server y sus evidencias de uso.<br><br>**AV2 — BC03 y backend:** Trabajé en Crisis Alert Management. Implementé el dominio y los casos de uso de alertas, [la persistencia JPA y el adaptador de autorización de cuidadores](https://github.com/Open-SourceHelper/Backend-Application/commit/365da2b2d1b9c6e0cdd5c1431586fbdf6799d09a) y [la API REST con Spring Boot, configuración de seguridad y código de pruebas](https://github.com/Open-SourceHelper/Backend-Application/commit/226279b3bab5af028f091f3b3ad501b3d9a7473f). También ajusté [la interfaz de alertas](https://github.com/Open-SourceHelper/Frontend-Application/commit/84b8feabfebdedba1e0cbef13a92097ea753a091) y actualicé el [capítulo 5](https://github.com/Open-SourceHelper/Report/pull/10) para documentar los avances, el despliegue de la landing y la [arquitectura vigente de cinco contextos](https://github.com/Open-SourceHelper/Report/pull/13).<br><br>**Trabajo complementario de Open Source:** Preparé los guiones, ejemplos y prácticas de mis lecciones 1 y 6. Organicé el [repositorio independiente del curso de Java](https://github.com/Open-SourceHelper/java-fundamentals-course-neurosync) y documenté cómo ejecutar los ejemplos en el navegador. | **AV1:** Fortalecí mis habilidades de comunicación escrita mediante la elaboración de documentación técnica y de investigación, organizando de manera clara la información de la startup, la problemática, las entrevistas y el diseño de la base de datos.<br><br>**TB1:** Mejoré mi capacidad para estructurar y documentar información técnica, relacionando las funcionalidades implementadas con la arquitectura del sistema. Asimismo, las correcciones del reporte me permitieron desarrollar mayor precisión y claridad en la presentación escrita de los avances del proyecto.<br><br>**Okuhama Diaz, Matthew Shinko**: Aprendí a presentar la misma solución con distinto nivel de detalle: beneficios para los usuarios en la landing, contratos y evidencias para el equipo técnico, e instrucciones paso a paso para principiantes en el curso de Java. |


### Cierre TB2 y Student Outcome 5

La colaboración se evidencia en la separación de responsabilidades, integración de cinco contextos, correcciones de contratos y revisión de cambios antes de publicar. El equipo adoptó un objetivo común: mantener una aplicación utilizable con autorización por niño y documentación verificable. La revisión final conserva los diagramas y capturas aportados por otros integrantes, ejecuta pruebas de regresión y distingue resultados técnicos de validación con usuarios.

El historial de los repositorios y la sección 5.2.4.8 documentan la integración del trabajo del equipo. El informe de participación reúne las responsabilidades y la evaluación del Team Leader.

## Capítulo I: Introducción

### 1.1 Startup Profile

#### 1.1.1. Descripción de la Startup

NeuroSync es una startup tecnológica orientada al desarrollo de soluciones digitales que faciliten la comunicación y coordinación entre familiares, cuidadores y profesionales que acompañan a niños con condiciones del neurodesarrollo, como el Trastorno del Espectro Autista (TEA), el Trastorno por Déficit de Atención e Hiperactividad (TDAH) y el síndrome de Down.
La startup busca atender las dificultades que enfrentan las redes de cuidado para compartir información relevante, acceder a pautas de actuación individualizadas y responder de manera coordinada durante episodios de desregulación emocional, conductual o sensorial.
Su propuesta contempla el desarrollo de Kinemo, una plataforma web que permitirá gestionar perfiles infantiles, organizar redes de cuidadores autorizados, comunicar alertas, consultar recomendaciones profesionales y registrar observaciones sobre los episodios.

Misión: Facilitar la comunicación y coordinación entre familias, cuidadores y profesionales mediante soluciones digitales accesibles que contribuyan a un acompañamiento informado, organizado y continuo de niños con condiciones del neurodesarrollo.

#### 1.1.2. Perfiles de integrantes del equipo

| Ingeniería de Software                                                                                                                                   | Fabricio Flores Chavez <br> U202212327                                                                |
|----------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| **Descripción:** Me gusta mucho seguir aprendiendo cosas nuevas y poder ser un gran profesional, y siempre poder ayudar a los demás en lo que necesiten. | ![Fabricio Flores Chavez](NeuroSync/assets/img/1_1_2-perfiles-de-integrantes-del-equipo/Fabricio.png) |

| Ingeniería de Software                                                                                                                                                                           | Felipe Marcelo Huamanchumo Chicchon <br> U20241B932                                                              |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|
| **Descripción:** Soy una persona que le busca la vuelta a los problemas, con ganas de salir adelante y de seguir aprendiendo cosas nuevas, siempre dando lo mejor de mí para alcanzar mis metas. | ![Felipe Marcelo Huamanchumo Chicchon](NeuroSync/assets/img/1_1_2-perfiles-de-integrantes-del-equipo/Felipe.png) |

| Ingeniería de Software                                                                                                                                                                                                                                                                                                                                                | Gabriel Alejandro Vilchez Vite <br> U202416903                                                                |
|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------|
| **Descripción:** Actualmente estudio la carrera de ingeniería de software y me considero una persona que no deja todos sus trabajos pendientes a última hora y que siempre trata de terminar todos sus trabajos a tiempo. Actualmente tengo conocimientos en matemáticas y en algunos lenguajes de programación como C++ y Matlab. Actualmente estoy estudiando Java. | ![Gabriel Alejandro Vilchez Vite](NeuroSync/assets/img/1_1_2-perfiles-de-integrantes-del-equipo/Gabriel.png)  |

| Ingeniería de Software                                                                                                                                                                       | Matthew Shinko Okuhama Diaz <br> U202419311                                                               |
|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| **Descripción:** Soy estudiante de ingeniería de software y me considero una persona estudiosa y trabajadora muy enfocado en sus estudios. Tengo conocimientos en programación (C++ y HTML). | ![Matthew Shinko Okuhama Diaz](NeuroSync/assets/img/1_1_2-perfiles-de-integrantes-del-equipo/Matthew.png) |

| Ingeniería de Software                                                                                                                                                                                                                                       | Cristian Joseph Trigoso Garrido <br> U202318865                                                                |
|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| **Descripción:** Me gusta la superación personal y el aprendizaje continuo en el ámbito del desarrollo de software. Me motiva explorar y dominar nuevas herramientas tecnológicas para aportar soluciones creativas y de impacto en proyectos colaborativos. | ![Cristian Joseph Trigoso Garrido](NeuroSync/assets/img/1_1_2-perfiles-de-integrantes-del-equipo/Cristian.png) |

### 1.2 Solution Profile

#### 1.2.1. Antecedentes y problemática

**Antecedentes**

El acompañamiento cotidiano de niños con condiciones del neurodesarrollo, como TEA, TDAH y síndrome de Down, puede involucrar a diferentes familiares, cuidadores y profesionales. Cada niño presenta necesidades particulares, por lo que resulta importante que las personas responsables de su cuidado conozcan las recomendaciones y pautas de actuación correspondientes.

Durante los episodios de desregulación emocional, conductual o sensorial, la comunicación entre los integrantes de la red de cuidado adquiere especial importancia. Sin embargo, cuando las indicaciones se transmiten únicamente mediante conversaciones, mensajes dispersos o anotaciones personales, pueden presentarse dificultades para acceder oportunamente a información relevante y coordinar las acciones de los cuidadores.

Asimismo, la ausencia de un registro compartido de observaciones puede dificultar que familiares y profesionales conozcan lo ocurrido durante estos episodios y mantengan un seguimiento organizado.

**Análisis de la problemática (5W + 2H)**

- **Who:** Padres, familiares, cuidadores autorizados y profesionales que participan en el acompañamiento de niños con condiciones del neurodesarrollo.

- **What:** Dificultades para comunicar episodios de desregulación, coordinar la respuesta de los cuidadores, consultar pautas individualizadas y compartir información para el seguimiento.

- **Where:** Hogares, espacios familiares y otros entornos cotidianos en los que diferentes personas asumen el cuidado del niño.

- **When:** Principalmente durante episodios de desregulación y en los momentos posteriores que requieren comunicación y seguimiento.

- **Why:** La información relevante puede encontrarse dispersa entre distintos medios, dificultando su disponibilidad y consulta por parte de toda la red de cuidado autorizada.

- **How:** Los cuidadores recurren a llamadas, mensajes o indicaciones previas para comunicar lo ocurrido y decidir cómo actuar, lo que puede generar demoras o información incompleta.

- **How Much:** La frecuencia e impacto de estas dificultades pueden variar según las necesidades del niño, la cantidad de cuidadores involucrados y los mecanismos de comunicación utilizados.

**Puntos que debe resolver la solución:**

- Facilitar la comunicación de alertas sobre episodios de desregulación a los cuidadores autorizados.
- Permitir la gestión de perfiles infantiles y redes de cuidado con permisos diferenciados.
- Facilitar el acceso a pautas individualizadas previamente proporcionadas o validadas por profesionales.
- Permitir el registro de observaciones y el seguimiento de los episodios.
- Apoyar la continuidad de las rutinas acordadas entre familiares, cuidadores y profesionales.

**Objetivo General:** Desarrollar Kinemo, una plataforma web que facilite la comunicación, coordinación y seguimiento entre familiares, cuidadores autorizados y profesionales durante episodios de desregulación en niños con condiciones del neurodesarrollo, mediante alertas digitales, acceso a pautas individualizadas, gestión de rutinas y registro de observaciones.

#### 1.2.2 Lean UX Process

En esta sección se aplica el proceso Lean UX para identificar las necesidades de los segmentos objetivo, establecer los problemas que NeuroSync busca resolver y definir los supuestos que orientan el desarrollo de Kinemo.

Debido a que se trata de una nueva iniciativa, se utiliza el enfoque Brand New Initiative para formular el Lean UX Problem Statement. Posteriormente, se establecen los Assumptions y Hypothesis Statements, que permitirán evaluar las principales decisiones relacionadas con la solución propuesta. Finalmente, estos elementos se integran en el Lean UX Canvas.

##### 1.2.2.1 Lean UX Problem Statements

Actualmente, el acompañamiento de niños con condiciones del neurodesarrollo, como TEA, TDAH y síndrome de Down, puede involucrar a padres, familiares, cuidadores y profesionales que necesitan compartir información y coordinar acciones durante situaciones de desregulación emocional, conductual o sensorial. Esta coordinación suele apoyarse en llamadas telefónicas, mensajes y recomendaciones compartidas por diferentes medios, lo que puede dificultar el acceso oportuno a información relevante.

Las herramientas de comunicación y organización utilizadas habitualmente no siempre permiten integrar en un mismo entorno la gestión de cuidadores autorizados, la comunicación de alertas, el acceso a pautas individualizadas y el seguimiento de episodios de desregulación. Esto representa una oportunidad para mejorar la coordinación y continuidad del acompañamiento entre los integrantes de la red de cuidado.

Kinemo buscará atender esta necesidad mediante una plataforma web que permita administrar perfiles infantiles, gestionar redes de cuidadores autorizados, comunicar alertas digitales, consultar pautas de actuación proporcionadas o validadas por profesionales y registrar observaciones para el seguimiento de los episodios. La plataforma también incorporará herramientas para organizar rutinas de apoyo.

La propuesta se enfocará inicialmente en familias y cuidadores de niños de 3 a 12 años con condiciones del neurodesarrollo, así como en los profesionales que participan en su acompañamiento, considerando a Lima Metropolitana como ámbito inicial de investigación y validación.

Se considerará que la propuesta está obteniendo resultados favorables cuando los cuidadores participantes puedan localizar oportunamente las pautas correspondientes, comunicar situaciones de desregulación a su red autorizada y registrar observaciones de manera satisfactoria. Asimismo, se evaluará si los profesionales participantes consideran útil la información compartida para dar continuidad al seguimiento de los niños.

##### 1.2.2.2 Lean UX Assumptions

#### Business Assumptions
- BA01: Creemos que existe una oportunidad para ofrecer una plataforma digital especializada en la coordinación de redes de cuidado de niños con condiciones del neurodesarrollo.

- BA02: Creemos que las familias y los profesionales pueden encontrar valor en una herramienta que centralice la comunicación, las pautas de actuación y el seguimiento de episodios.

- BA03: Creemos que Kinemo puede desarrollarse como una plataforma web SaaS que permita ampliar progresivamente su alcance y cantidad de usuarios.

#### Business Outcome Assumptions

- BOA01: Creemos que una experiencia sencilla para comunicar episodios de desregulación favorecerá la adopción inicial de Kinemo por parte de las familias.

- BOA02: Creemos que facilitar el acceso a información relevante contribuirá a aumentar el uso recurrente de la plataforma por parte de los cuidadores.

- BOA03: Creemos que la participación de profesionales en la gestión de pautas y observaciones contribuirá a mejorar la percepción de utilidad y la continuidad de uso de Kinemo.

#### User Assumptions

- UA01: Creemos que los padres y familiares responsables del cuidado necesitan mantener informados a los demás cuidadores autorizados.

- UA02: Creemos que los cuidadores secundarios necesitan consultar información clara sobre las necesidades del niño y las pautas de actuación correspondientes.

- UA03: Creemos que los profesionales requieren recibir observaciones sobre situaciones ocurridas fuera de las sesiones de atención.

#### User Outcome and Benefit Assumptions

- UOBA01: Creemos que los cuidadores desean comunicar oportunamente los episodios de desregulación y conocer las acciones recomendadas para cada niño.

- UOBA02: Creemos que las familias buscan mejorar la coordinación entre las personas que participan en el cuidado del niño.

- UOBA03: Creemos que los cuidadores necesitan acceder a pautas individualizadas para aplicar las recomendaciones profesionales de manera consistente.

- UOBA04: Creemos que las familias y los profesionales desean mantener un historial organizado de observaciones que facilite el seguimiento de los episodios.

#### Feature Assumptions

- FA01: Creemos que una funcionalidad de alertas digitales permitirá a los cuidadores comunicar episodios de desregulación a los integrantes autorizados de la red de cuidado.

- FA02: Creemos que la gestión de perfiles infantiles y redes de cuidado permitirá organizar la información del niño y controlar quiénes pueden acceder a ella.

- FA03: Creemos que el acceso a pautas de actuación individualizadas y rutinas de apoyo facilitará la consulta de recomendaciones durante el cuidado cotidiano.

- FA04: Creemos que el registro de observaciones y el historial de episodios facilitarán el intercambio de información entre cuidadores y profesionales.

##### 1.2.2.3 Lean UX Hypothesis Statements

**Hypothesis Statement 1: Comunicación de alertas digitales**

Creemos que lograremos incrementar la adopción inicial de Kinemo por parte de las familias

si los padres y cuidadores autorizados

consiguen comunicar oportunamente un episodio de desregulación a los integrantes de su red de cuidado

mediante la funcionalidad de alertas digitales de Kinemo.

Criterio de validación: Al menos el 80 % de los cuidadores participantes completa correctamente un escenario simulado de activación y comunicación de una alerta durante las pruebas de usabilidad.

**Hypothesis Statement 2: Gestión de perfiles y redes de cuidado**

Creemos que lograremos incrementar el uso recurrente de Kinemo

si los padres y familiares responsables

consiguen organizar la información del niño y compartirla únicamente con las personas autorizadas para participar en su cuidado

mediante la gestión de perfiles infantiles y redes de cuidadores de Kinemo.

Criterio de validación: Al menos el 80 % de los padres participantes consigue agregar un cuidador autorizado y configurar sus permisos durante las pruebas de usabilidad.

**Hypothesis Statement 3: Acceso a pautas individualizadas y rutinas de apoyo**

Creemos que lograremos incrementar el uso recurrente de Kinemo por parte de los cuidadores

si los familiares y cuidadores autorizados

consiguen consultar las recomendaciones y rutinas correspondientes a las necesidades individuales del niño

mediante las funcionalidades de pautas de actuación y gestión de rutinas de Kinemo.

Criterio de validación: Al menos el 80 % de los cuidadores participantes consigue localizar la pauta correspondiente en un escenario de prueba y declara que la información resulta clara y útil.

**Hypothesis Statement 4: Registro de observaciones y seguimiento**

Creemos que lograremos mejorar la percepción de utilidad de Kinemo entre los profesionales y favorecer su continuidad de uso

si los profesionales que acompañan al niño

consiguen consultar observaciones registradas por los cuidadores y acceder a información organizada sobre episodios anteriores

mediante las funcionalidades de registro de observaciones e historial de episodios de Kinemo.

Criterio de validación: Al menos el 80 % de los profesionales participantes consigue consultar el historial de un niño y considera que la información presentada resulta útil para el seguimiento de las situaciones reportadas.

##### 1.2.2.4 Lean UX Canvas

<img src="NeuroSync/assets/img/1_2_2_4-lean-ux-canvas/Lean_UX_Canvas.jpg">

**Link:**<br>https://miro.com/welcomeonboard/U1c5M2RpZDN6L211eTVJd2tCQXk4b2xDQk5LUVc2WmQ0c2ZkS1o4bHlNQ3FrTU4zQ052bkxkQTM4eFR2dDZJdzNOOFVpaC95UmwxTzkxRGdOeWNoWDF0RXpCbmQ0NHZBOWF3cWtMVmZhelRPam92WkV0Vm51cUJHL09seXBUMHF0R2lncW1vRmFBVnlLcVJzTmdFdlNRPT0hdjE=?share_link_id=680292650527

### 1.3. Segmentos objetivo

Para el desarrollo del proyecto se han identificado dos segmentos objetivos principales, los cuales interactúan de manera complementaria dentro de la solución web:

**Segmento 1: Familias y red de cuidado cercano (Padres y Cuidadores)**

**Descripción:** Padres, familiares y cuidadores responsables del acompañamiento cotidiano de niños de 3 a 12 años con condiciones del neurodesarrollo, como TEA, TDAH o síndrome de Down. Este segmento necesita compartir información relevante sobre las necesidades individuales del niño, coordinar las acciones de las personas autorizadas y disponer de pautas de actuación durante episodios de desregulación emocional, conductual o sensorial.

Entre sus principales necesidades se encuentran la comunicación oportuna de alertas, el acceso a recomendaciones individualizadas, la organización de rutinas de apoyo y el registro de observaciones que permitan mantener informados a los integrantes de la red de cuidado.

**Características demográficas:**

- **Edad:** 25 a 65 años.
- **Ubicación:** Lima Metropolitana.
- **Nivel educativo:** Secundaria completa, técnico o superior.
- **Uso tecnológico:** Nivel básico a intermedio; utilizan principalmente teléfonos (smartphones) y navegadores web para mensajería y consulta de información cotidiana.

**Sustento estadístico:**

Según el Instituto Nacional de Estadística e Informática (INEI), en el Perú existen más de 3.2 millones de personas con alguna dificultad o limitación permanente, de las cuales el 30.7% reside en hogares extendidos (familias nucleares acompañadas por abuelos u otros parientes a cargo del cuidado del hogar).

De acuerdo con el Registro Nacional de CONADIS, más del 82% de las personas registradas presentan limitaciones directas en el cuidado personal y un 61% en la conducta, lo que exige una constante coordinación entre múltiples miembros del hogar.

**Segmento 2: Profesionales de la Salud Mental y Terapeutas Infantiles**

**Descripción:** Psicólogos infantiles, terapeutas ocupacionales y otros profesionales especializados en el acompañamiento de niños con condiciones del neurodesarrollo. Este segmento participa en la orientación de las familias y puede proporcionar pautas individualizadas para el cuidado cotidiano y el manejo de episodios de desregulación.

Los profesionales necesitan contar con información organizada sobre las situaciones observadas por los cuidadores fuera de las sesiones de atención, con el propósito de facilitar la comunicación con las familias y dar continuidad al acompañamiento del niño.

Kinemo busca facilitar la consulta de observaciones e historiales de episodios y la disponibilidad de recomendaciones profesionales para los integrantes autorizados de la red de cuidado, sin sustituir la evaluación ni la intervención clínica.

**Características demográficas:**

- **Edad:** 26 a 55 años.
- **Ubicación:** Principales centros urbanos del país.
- **Nivel educativo:** Licenciatura universitaria en Psicología o Terapia Ocupacional, con colegiatura vigente y especializaciones en neurodiversidad.
- **Uso tecnológico:** Nivel intermedio; acostumbran gestionar agendas, historiales clínicos y comunicación con pacientes a través de computadoras portátiles y aplicaciones web.

**Sustento estadístico:**

Según el Colegio de Psicólogos del Perú (CPsP) y datos del Ministerio de Salud (MINSA), la demanda de consultas psicológicas infantiles y neurodesarrollo se ha incrementado en más de un 40% en los últimos años.

Cerca del 70% de especialistas independientes indican que sus mayores obstáculos son la falta de continuidad de las pautas terapéuticas en casa y la dificultad de que cuidadores secundarios (distintos a los padres) repliquen correctamente las técnicas de regulación.

## Capítulo II: Requirements Elicitation & Analysis

### 2.1 Competidores

En esta sección, se analizan y explican los principales competidores que están relacionados con la solución que se ha planteado, de este modo se van a considerar fundamentalmente competidores que son directos, siendo aquéllos que ofrecen productos digitales centrados en el seguimiento, la organización y el soporte del cuidado de los niños con condiciones del neurodesarrollo, pero también se van a considerar aquellos competidores que son indirectos, quienes aunque no ofrecen las mismas funcionalidades cubren parcialmente las necesidades de la gestión de las rutinas, el seguimiento de los tratamientos, la comunicación entre familias y especialistas y el soporte a los cuidadores. A través del análisis se podrá realizar una comparación sobre las principales características y modelos de negocio con los que trabajan los competidores, así como poder detectar oportunidades de diferenciación para la aplicación propuesta.

**Tiimo:** Es una aplicación móvil que está dirigida para las personas con TDAH y autismo. Dentro de la aplicación, los usuarios pueden crear horarios visuales, establecer rutinas, usar temporizadores o recibir avisos para la finalización de las tareas a realizar. La aplicación cuenta con una versión gratuita y una versión premium que otorga la posibilidad de usar algunas funcionalidades adicionales.

**Brili:** Es una aplicación móvil que se centra en establecer y hacer seguimiento de rutinas estructuradas, principalmente relacionada con actividades para niños o personas precisan ayuda para poder gestionar sus rutinas diarias. Permite crear rutinas a medida, temporizadores para el control del tiempo, notificaciones o visión de las actividades paso a paso. Esta aplicación es gratuita y, al mismo tiempo, cuenta con modalidades de pago con función extra.

**AutismDock:** Es una aplicación móvil centrada en ofrecer apoyo a los menores con autismo y a las personas responsables de cuidarles. La app permite crear rutinas visuales personalizadas, organizar horarios, usar temporizadores y programar recompensas para ayudar a conseguir realizar la actividad; y está orientada a padres, cuidadores, profesores y terapeutas, y por ello el contenido presenta aspectos similares a lo que se propone en este proyecto. La aplicación tiene una versión demo y también tiene funciones adicionales a través de su modelo de servicio.

#### 2.1.1 Análisis competitivo

En esta sección se ejecuta un análisis de los competidores más relevantes identificados, con la intención de conocer mejor sus características, funcionalidades y propuestas de valor, con el cual se busca realizar una comparación entre la percepción inicial que se tenía de estas soluciones con sus verdaderas características, así como identificar el potencial de mejora, las características que refuercen nuestra propuesta y también los elementos diferenciadores de nuestra propuesta.

|                     |                                                       | Kinemo <br/>![Kinemo](NeuroSync/assets/img/2_1_1-analisis-competitivo/kinemo.png)                                                                                                                                                                                                                                                                                                | Tiimo ![tiimo](NeuroSync/assets/img/2_1_1-analisis-competitivo/Tiimo.jpg)                                                                                                                                                                         | Brili ![brili](NeuroSync/assets/img/2_1_1-analisis-competitivo/brili.png)                                                                                                                                                      | AutismDock ![autism](NeuroSync/assets/img/2_1_1-analisis-competitivo/autism.png)                                                                                                                                                     |
|---------------------|-------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Perfil              | Overview                                              | Startup que desarrolla Kinemo, una plataforma web SaaS dirigida a familias, cuidadores y profesionales que acompañan a niños de 3 a 12 años con TEA, TDAH o síndrome de Down. Permite organizar rutinas, registrar observaciones y compartir pautas de cuidado.                                       | Aplicación de planificación visual diseñada para facilitar la organización de actividades, la gestión del tiempo y las rutinas, especialmente para personas neuro divergentes. | Aplicación especializada en la creación y ejecución de rutinas mediante actividades organizadas, temporizadores y herramientas de seguimiento.             | Plataforma digital orientada al apoyo de personas autistas, sus familias y profesionales mediante herramientas de comunicación, rutinas visuales y seguimiento. |
|                     | Ventaja competitiva ¿Qué valor ofrece a los clientes? | Propone centralizar en una sola plataforma las rutinas del niño, sus necesidades particulares, las estrategias de apoyo y las observaciones compartidas entre familiares, cuidadores y profesionales autorizados. Su valor propuesto es facilitar la continuidad y coordinación del cuidado infantil. | Ofrece una experiencia de planificación visual y personalizable que ayuda a los usuarios a estructurar sus actividades y gestionar su tiempo de acuerdo con sus necesidades.   | Permite transformar las actividades diarias en rutinas estructuradas y guiadas por temporizadores, ayudando a mantener la organización y completar tareas. | Permite transformar las actividades diarias en rutinas estructuradas y guiadas por temporizadores, ayudando a mantener la organización y completar tareas.      |
|                     |                                                       |                                                                                                                                                                                                                                                                                                       |                                                                                                                                                                                |                                                                                                                                                            |                                                                                                                                                                 |
| Perfil de Marketing | Mercado objetivo                                      | Familias y cuidadores de niños de 3 a 12 años; psicólogos y terapeutas infantiles.                                                                                                                                                                                                                    | Personas neurodivergentes y usuarios que necesitan apoyo para organizarse.                                                                                                     | Personas con TDAH que buscan estructurar sus rutinas.                                                                                                      | Personas autistas, familias, cuidadores, terapeutas y centros educativos.                                                                                       |
|                     | Estrategias de marketing                              | Propuesta: contenido educativo, demostraciones y alianzas con profesionales.                                                                                                                                                                                                                          | Comunicación centrada en productividad, accesibilidad y neurodivergencia.                                                                                                      | Comunicación enfocada en rutinas, hábitos y gestión del tiempo para personas con TDAH.                                                                     | Recursos educativos, cursos, comunidad y soluciones diferenciadas para familias y profesionales.                                                                |
|                     |                                                       |                                                                                                                                                                                                                                                                                                       |                                                                                                                                                                                |                                                                                                                                                            |                                                                                                                                                                 |
| Perfil de Producto  | Productos & Servicios                                 | Perfiles infantiles, guías, rutinas, temporizadores, observaciones y red de cuidado.                                                                                                                                                                                                                  | Planificador visual, listas de tareas, temporizadores y planificación con IA.                                                                                                  | Rutinas personalizables, tareas, temporizadores y seguimiento del progreso.                                                                                | Rutinas visuales, comunicación aumentativa, regulación, seguimiento y portal profesional.                                                                       |
|                     | Precios & Costos                                      | Propuesta: S/19.90 familiar y S/49.90 profesional al mes.                                                                                                                                                                                                                                             | La versión Pro de Tiimo cuesta $7.99 al mes o $79.99 al año                                                                                                                    | US$7.99 mensual, US$34.99 semestral o US$49.99 anual en App Store de EE. UU.                                                                               | Google Play anuncia Premium desde €3.99 mensuales.                                                                                                              |
|                     | Canales de distribución (Web y/o Móvil)               | Aplicación web responsive y landing page.                                                                                                                                                                                                                                                             | Web, iOS, iPadOS, watchOS y Android.                                                                                                                                           | Aplicación móvil.                                                                                                                                          | Sitio web y aplicación Android.                                                                                                                                 |

|               |               | Kinemo <br/>![Kinemo](NeuroSync/assets/img/2_1_1-analisis-competitivo/kinemo.png)                                                                                                                                                                                                                                                                                                                                  | Tiimo ![tiimo](NeuroSync/assets/img/2_1_1-analisis-competitivo/Tiimo.jpg)                                                                                                                                                                                                                                                                                                       | Brili ![brili](NeuroSync/assets/img/2_1_1-analisis-competitivo/brili.png)                                                                                                                                                                                                                                                                                                                    | AutismDock ![autism](NeuroSync/assets/img/2_1_1-analisis-competitivo/autism.png)                                                                                                                                                                                                                                                                                                                                           |
|---------------|---------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Análisis SWOT | Fortalezas    | Enfoque definido en el cuidado infantil.<br>Propuesta de coordinación entre familiares y profesionales.<br>Experiencia web diseñada para distintos dispositivos.                                                                                                                                                                         | Cuenta con herramientas de planificación visual y organización de actividades.<br>Permite utilizar rutinas, temporizadores, listas de tareas y recordatorios.<br>Su propuesta está orientada a personas neurodivergentes y a la gestión de actividades cotidianas.                                            | Permite crear y personalizar rutinas estructuradas.<br>Incorpora temporizadores, notificaciones y seguimiento de actividades.<br>Cuenta con herramientas orientadas a facilitar el cumplimiento de las actividades diarias.                                                                                               | Está orientada específicamente al apoyo de personas autistas.<br>Considera dentro de su público a familias, cuidadores, terapeutas y profesionales.<br>Incluye rutinas visuales, herramientas de comunicación y seguimiento.                                                                                                                          |
|               | Debilidades   | Es una propuesta nueva y todavía no cuenta con una base consolidada de usuarios.<br>Requiere validar con familias y profesionales que las funcionalidades propuestas respondan a sus necesidades reales.<br>La plataforma depende de que los padres y profesionales mantengan actualizada la información del niño y sus pautas de apoyo. | Su enfoque principal está relacionado con la planificación y organización personal.<br>No está centrado específicamente en la coordinación de una red de cuidadores alrededor de un niño.<br>Su propuesta no se enfoca principalmente en centralizar pautas personalizadas proporcionadas por un profesional. | Su propuesta se concentra principalmente en la organización de rutinas y la gestión del tiempo.<br>No tiene como eje principal la coordinación entre padres, cuidadores y profesionales.<br>Presenta un alcance más limitado respecto a la gestión de información específica sobre las necesidades individuales del niño. | Su enfoque está principalmente relacionado con el autismo y no necesariamente con las tres condiciones consideradas por Kinemo.<br>Existe una coincidencia importante con Kinemo en herramientas como rutinas visuales y apoyo a cuidadores.<br>Puede requerir que los usuarios se adapten a las funcionalidades disponibles dentro de su plataforma. |
|               | Oportunidades | Incorporar progresivamente nuevas herramientas para facilitar la coordinación entre la familia y los profesionales.<br>Ampliar la plataforma hacia otros profesionales relacionados con el neurodesarrollo.<br>Desarrollar funcionalidades que permitan adaptar las rutinas y guías a las necesidades particulares de cada niño.         | Ampliar sus funcionalidades hacia otros escenarios de acompañamiento y cuidado.<br>Continuar desarrollando herramientas relacionadas con la organización de actividades para personas neurodivergentes.                                                                                                       | Incorporar nuevas funcionalidades relacionadas con el seguimiento y personalización de las rutinas.<br>Ampliar sus herramientas para atender diferentes necesidades de organización y acompañamiento.                                                                                                                     | Ampliar sus herramientas de apoyo y seguimiento para diferentes contextos de cuidado.<br>Continuar incorporando funcionalidades dirigidas a familias y profesionales.                                                                                                                                                                                 |
|               | Amenazas      | Existencia de aplicaciones consolidadas que ya ofrecen rutinas visuales, temporizadores y herramientas de organización.<br>Posible preferencia de algunos usuarios por herramientas que ya conocen y utilizan.<br>Necesidad de diferenciarse frente a soluciones especializadas en planificación o apoyo al autismo.                     | Competencia de otras aplicaciones de planificación visual y gestión de rutinas.<br>Aparición de nuevas soluciones especializadas en necesidades concretas de personas neurodivergentes.                                                                                                                       | Competencia de aplicaciones de planificación y gestión de rutinas.<br>Diferenciación limitada si otras soluciones incorporan herramientas similares de temporización y seguimiento.                                                                                                                                       | Competencia de plataformas especializadas en rutinas, comunicación y regulación.<br>Nuevas soluciones que integren en una sola plataforma las necesidades de familias, cuidadores y profesionales.                                                                                                                                                    |

#### 2.1.2 Estrategias y tácticas frente a competidores

**Tiimo:** Kinemo se enfocará en algo distinto de otras aplicaciones que se centran en la planificación visual y la organización personal. Su enfoque estará orientado a la continuidad del cuidado del niño. La continuidad del cuidado del niño será el punto clave de Kinemo. Muchas aplicaciones no se preocupan por esto. Kinemo sí lo hará. El cuidado del niño será el centro de atención. No se tratará sólo de planificar o organizar. Se tratará de cuidar de manera continua. Ese será el objetivo principal de Kinemo.

Tácticas:
* Es importante resaltar el perfil individual del niño, mostrando el perfil individual del niño, sus necesidades particulares, sus desencadenantes y sus estrategias de apoyo.
* Promover el uso de guías prácticas ayudará a cualquier cuidador a conocer cómo actuar cuando el niño se desregule. Además, incorporar permisos de acceso permitirá a padres, familiares, cuidadores y profesionales compartir información de manera controlada.
* Usar demostraciones y contenido educativo mostrará cómo Kinemo puede facilitar la continuidad de las recomendaciones cuando el niño no esté en las sesiones de terapia.

**Brili:** Kinemo se diferenciará de otras soluciones que solo se concentran en crear y ejecutar rutinas. En lugar de eso, incluirá herramientas que conectan esas rutinas con las necesidades individuales del niño y con las recomendaciones de los profesionales que lo atienden.

Tácticas:
* Combina las rutinas visuales con temporizadores y actividades adaptadas a cada niño.
* Añade guías de apoyo a la organización diaria, para ayudar con transiciones y momentos de desregulación.
* Permite que los cuidadores registren observaciones sobre el comportamiento del niño y las actividades del niño.
* Muestra casos de uso donde la información registrada ayude a mantener mayor continuidad entre el hogar y el acompañamiento profesional.

**AutismDock:** Debido a que AutismDock tiene funciones relacionadas con rutinas visuales, comunicación, regulación y seguimiento, Kinemo se enfocará en distinguirse al atender a niños con TEA, TDAH y síndrome de Down. También se destacó por la coordinación específica de su red de cuidados.

Tácticas:
* Kinemo está diseñado para ayudar a personas con diferentes condiciones de desarrollo neurológico, no solo a un tipo específico de usuario.
* Es importante que los psicólogos y otros especialistas estén involucrados. Para eso, se crean guías adaptadas a cada niño.
* Se necesita un sistema de acceso que permita compartir datos solo con las personas autorizadas en el equipo de cuidado.
* Se usará material informativo y se buscarán colaboraciones con expertos para mostrar el beneficio de tener las recomendaciones terapéuticas disponibles para todos los cuidadores.

**Estrategia general:** Kinemo dirigirá la orientación de su posicionamiento a la continuidad y coordinación del cuidado en el sentido de dejar de competir exclusivamente desde la funcionalidad de planificación / temporización, es decir, intentar aprovechar una oportunidad de atender una necesidad que es la combinación de la organización diaria, ayuda durante el desbordamiento, llegadas, seguimiento, la familia, los cuidadores y profesionales.

Tácticas generales:
* Hacer pruebas tanto con familias como con profesionales que permitan comprobar que las funciones correspondan con situaciones de cuidado reales.
* Ofrecer una experiencia web sencilla y accesible desde diversos dispositivos.
* Disponer de perfiles, rutinas, y guías de cada niño actualizadas para la conservación de la utilidad de la información compartida.
* Valerse de las demostraciones, de la parte de educación, y de potentes alianzas con profesionales, como vehículos de difusión.
* Hacer revisiones periódicas de las funcionalidades de los competidores como forma de detectar nuevas oportunidades de diferenciación.
* Evitar que la propuesta de valor dependa exclusivamente de funciones simples, fácilmente replicables (temporizadores, listas de actividades), reafirmar la coordinación de la red de cuidado y la personalización de las recomendaciones.

### 2.2 Entrevistas

#### 2.2.1. Diseño de entrevistas

El diseño de entrevistas tiene como finalidad conocer las experiencias, necesidades y dificultades de los segmentos objetivo de NeuroSync: familias y cuidadores de niños con condiciones del neurodesarrollo, y profesionales de la salud mental y terapeutas infantiles.

Las entrevistas se estructuraron mediante preguntas demográficas, hábitos tecnológicos, mecanismos de comunicación, organización de rutinas, aplicación de recomendaciones profesionales y seguimiento de episodios de desregulación.

A través de estas preguntas se buscó comprender cómo se transmite la información entre las personas responsables del cuidado, qué dificultades pueden surgir cuando intervienen diferentes cuidadores y qué mecanismos utilizan los profesionales para conocer las situaciones ocurridas fuera de las sesiones.

La información obtenida permite analizar las necesidades de comunicación, coordinación y continuidad del acompañamiento, así como identificar oportunidades para el desarrollo de Kinemo.

**Segmento 1: Familias y Red de Cuidado Cercano (Padres y Cuidadores)**

**Objetivo de la entrevista:** Identificar cómo los padres, familiares y cuidadores comparten información sobre las necesidades del niño, coordinan responsabilidades, consultan recomendaciones profesionales y enfrentan situaciones de desregulación. Asimismo, conocer los medios tecnológicos que utilizan y las dificultades que pueden presentarse cuando diferentes personas participan en el cuidado.

**Preguntas demográficas y de caracterización:**

1. ¿Cuál es su nombre completo, edad, ocupación y distrito de residencia?
2. ¿Cuál es su relación o parentesco con el menor bajo su cuidado y qué condición diagnosticada presenta (TEA, TDAH, Síndrome de Down)?
3. ¿Quiénes más componen el núcleo familiar o participan activamente en el cuidado del niño cuando usted no se encuentra disponible?
4. ¿Qué dispositivos utiliza cotidianamente (laptop, tablet o teléfono) y qué sistema operativo maneja con mayor frecuencia (Android, iOS, Windows)?
5. ¿Qué canales de mensajería, redes sociales o aplicaciones web consulta diariamente para coordinar tareas familiares (WhatsApp o navegador web)?

**Preguntas principales:**

1. ¿Cómo se transfieren las instrucciones y cuidados del menor cuando usted debe ausentarse y otra persona asume su atención temporal?
2. ¿Cómo registran y consultan las recomendaciones brindadas por el psicólogo o terapeuta del niño para su aplicación en el hogar?
3. Ante un episodio de crisis sensorial o bloqueo de conducta, ¿qué pasos sigue la persona a cargo para lograr que el menor recupere la calma?
4. ¿Qué situaciones de conflicto o desorientación ocurren si el cuidador de turno desconoce los detonantes o los reguladores sensoriales específicos del infante?
5. ¿Utilizan actualmente algún sistema de apoyos visuales o secuencias de rutinas en casa (pictogramas impresos, pizarras, notas manuales) y qué limitaciones presenta?

**Preguntas complementarias:**

1. ¿Cuál es su principal temor o frustración al momento de delegar la supervisión del niño a un familiar cercano o cuidador secundario?
2. Si dispusiera de una plataforma web con un manual interactivo accesible que guíe paso a paso ante emergencias y muestre la rutina del día, ¿qué aspectos esenciales le garantizarían que sea fácil de entender para cualquier persona de la familia?
3. ¿Qué disposición tendría su hogar para emplear una herramienta digital conectada con las indicaciones del especialista del menor?

**Segmento 2: Profesionales de la Salud Mental y Terapeutas Infantiles**

**Objetivo de la entrevista:** Comprender cómo los profesionales proporcionan pautas individualizadas, reciben información de las familias y realizan el seguimiento de situaciones ocurridas fuera de las sesiones. Además, identificar las dificultades relacionadas con la comunicación entre cuidadores y la continuidad de las recomendaciones profesionales.

**Preguntas demográficas y de caracterización:**

1. ¿Cuál es su nombre completo, edad y especialidad profesional?
2. ¿En qué modalidad (presencial, virtual o mixta) y en qué distrito o centro clínico brinda sus servicios terapéuticos?
3. ¿Qué plataformas o herramientas digitales utiliza actualmente en su práctica diaria para agendar, llevar registros o comunicarse con las familias consultantes?
4. ¿Qué tipo de dispositivos y navegadores web prefiere utilizar en su jornada de trabajo clínico?

**Preguntas principales:**

1. ¿De qué forma transmite habitualmente a los padres los planes de rutina y las estrategias de autorregulación acordadas en consulta?
2. ¿Con qué regularidad observa que las pautas brindadas en sesión se desvirtúan o dejan de aplicarse de forma continua en el hogar?
3. ¿Cómo evalúa el impacto en la evolución del menor cuando los cuidadores secundarios (abuelos, niñeras) actúan bajo criterios opuestos o empíricos?
4. ¿Qué mecanismo utiliza para enterarse de la frecuencia, intensidad y contexto de las desregulaciones o crisis que sufre el paciente fuera del consultorio?
5. ¿Qué dificultades encuentra en el diseño y entrega de materiales de apoyo visual (pictogramas, agendas) para que las familias los sostengan en el tiempo?

**Preguntas complementarias:**

1. ¿Estaría dispuesto(a) a recomendar a las familias una solución digital que centralice las pautas que usted define en consulta?
2. ¿Qué valor añadido aportaría a su labor profesional que toda la red de apoyo del paciente maneje exactamente el mismo lenguaje y protocolo de actuación validado por usted?

#### 2.2.2. Registro de entrevistas

En esta sección se presentan los registros de las entrevistas realizadas durante la etapa de investigación de NeuroSync. Se conserva la información proporcionada por los participantes, incluyendo sus características generales, herramientas digitales utilizadas, experiencias relacionadas con el acompañamiento de niños con condiciones del neurodesarrollo y opiniones sobre las dificultades de comunicación y seguimiento.

Los testimonios permiten comprender prácticas actuales relacionadas con la transmisión de recomendaciones, la participación de diferentes cuidadores y la recopilación de información sobre episodios ocurridos fuera de las sesiones profesionales.

Estos registros constituyen una fuente de información para el análisis de necesidades y la elaboración de los artefactos de Needfinding.

**Segmento 2: Profesionales de la Salud Mental y Terapeutas Infantiles**

**Entrevista N°1:**

**Nombre:** Tiziano

**Apellido:** Pertile

**Edad:** 26 años

**Distrito:** Miraflores

![tiziano](NeuroSync/assets/img/2_2_2-registro-de-entrevistas/tiziano.png)

**URL:** [Ver entrevista](https://1drv.ms/v/c/bae01487dfb322d2/IQD2SZF5KQz1RZkcJk_2BOfrASuUFUo7-JZc3-CKW2IeR1M?e=sWEitI)

**Inicia:** 00:21  
**Fin:** 04:57

**Resumen:**

El entrevistado es Tiziano Pertile, psicólogo de 26 años especializado en terapia infantil y orientado a familias. Trabaja principalmente de forma presencial en un consultorio de Miraflores y utiliza Google Calendar para agendar, WhatsApp para comunicarse con los padres y documentos digitales para sus registros. Utiliza principalmente una laptop para sus actividades clínicas y un iPhone para comunicarse y coordinar citas, siendo Google Chrome su navegador preferido.

Señala que las pautas terapéuticas suelen perder continuidad en el hogar por falta de tiempo, cambios en las rutinas o diferencias entre cuidadores. Para realizar el seguimiento, recoge información de los padres y solicita registros de los episodios cuando es necesario. También identifica dificultades para mantener actualizados y en uso constante los materiales visuales. Está dispuesto a recomendar una solución digital que centralice las pautas, siempre que sea sencilla, personalizable, segura y facilite que todos los cuidadores sigan las mismas indicaciones.

---

**Entrevista N°2:**

**Nombre:** Miguel Guillermo

**Apellido:** Málaga Gómez

**Edad:** 27 años

**Distrito:** Miraflores

![miguel](NeuroSync/assets/img/2_2_2-registro-de-entrevistas/Miguel.png)

**URL:** [Ver entrevista](https://1drv.ms/v/c/bae01487dfb322d2/IQCvUu83WappTJ25-IVsZLBJAav_mtNpggBzPM1XTL5VIA0?e=hCRrjk)

**Inicia:** 00:22  
**Fin:** 04:18

**Resumen:**

El entrevistado es Miguel Guillermo Málaga Gómez, psicólogo de 27 años especializado en terapia infantil y orientación a familias. Desarrolla su trabajo de manera presencial en un consultorio de Miraflores, complementándolo con sesiones virtuales. En su actividad profesional utiliza Google Calendar para organizar sus citas, WhatsApp para mantener contacto con los padres y documentos digitales para gestionar los registros. Trabaja principalmente desde una laptop y utiliza un iPhone para la comunicación; también prefiere Google Chrome.

Desde su experiencia, identifica dificultades para mantener las estrategias terapéuticas de manera constante en el hogar, especialmente cuando existen cambios en la rutina o diferentes criterios entre los cuidadores. Para conocer lo que ocurre fuera del consultorio, se apoya en la información proporcionada por los padres y en registros de los episodios. También observa dificultades para conservar y actualizar materiales visuales como pictogramas y agendas. Considera viable una solución digital que centralice las indicaciones y facilite su seguimiento entre los distintos cuidadores, siempre que sea segura, sencilla y adaptable a las necesidades de cada paciente.

---

**Entrevista N°3:**

**Nombre:** Ximena Fernanda

**Apellido:** Castillo Herrera

**Edad:** 30 años

**Distrito:** Magdalena del Mar

![ximena](NeuroSync/assets/img/2_2_2-registro-de-entrevistas/ximena.png)

**URL:** [Ver entrevista](https://1drv.ms/v/c/bae01487dfb322d2/IQAAM_Go3yUDT4n1yY5gcZhkAWRun0XjnmObSGcRQKVWXVw?e=JpaED9)

**Inicia:** 00:00  
**Fin:** 07:18

**Resumen:**

Se entrevistó a Ximena Fernanda Castillo Herrera, psicóloga de 30 años especializada en psicoterapia cognitivo-conductual, quien actualmente brinda terapias virtuales. Explicó que utiliza herramientas como Google Calendar, WhatsApp y Gmail para organizar sus citas, comunicarse con las familias y recibir registros de conducta y emociones. Destacó la importancia de trabajar conjuntamente con los padres para conocer lo que ocurre con los niños fuera de las sesiones y adaptar las recomendaciones según sus necesidades.

Asimismo, señaló que, ante situaciones de crisis, mantiene contacto con las familias mediante llamadas o videollamadas y, en algunos casos, realiza visitas presenciales. Manifestó interés en una aplicación que permita a los padres acceder rápidamente a herramientas y estrategias de apoyo según la situación que presente el niño, especialmente cuando el psicólogo no se encuentra disponible. Esta necesidad se relaciona con la propuesta de Kinemo de centralizar recomendaciones y facilitar la coordinación entre familias y profesionales.

---

**Entrevista N°4:**

**Nombre:** Fidia Mercedes

**Apellido:** Diaz Principe

**Edad:** 48 años

**Distrito:** Jesus Maria

![fidia](NeuroSync/assets/img/2_2_2-registro-de-entrevistas/fidia.png)

**URL:** [Ver entrevista](https://1drv.ms/v/c/bae01487dfb322d2/IQCod4d90d-rSIC_KtIIQLKDARTZk5GCU4g64wltZdlu_uw?e=IqqYrc)

**Resumen:**

La entrevistada es una profesional de psicología especializada en atención infantil y adolescente, orientada al trabajo con familias. Desarrolla sus sesiones principalmente de manera presencial, complementándose con atención virtual cuando es necesario. Utiliza WhatsApp para comunicarse con los padres, Google Calendar para organizar sus citas, Google Meet o Zoom para sesiones virtuales y documentos digitales para registrar información de sus pacientes.

Desde su experiencia, señala que las pautas terapéuticas suelen perder continuidad en el hogar cuando existen varios cuidadores que aplican estrategias diferentes. Para realizar el seguimiento, obtiene información de los padres y solicita registros de las crisis o episodios de desregulación cuando es necesario. También identifica dificultades para mantener el uso constante de materiales visuales como pictogramas y agendas. Considera útil una solución digital que centralice las recomendaciones y permita que todos los cuidadores sigan las mismas indicaciones de manera sencilla y organizada.

---

**Entrevista N°5:**

**Nombre:** Rosa Angélica

**Apellido:** Vite Luján

**Edad:** 70 años

**Distrito:** Lince

![rosi](NeuroSync/assets/img/2_2_2-registro-de-entrevistas/rosi.png)

**URL:** [Ver entrevista](https://upcedupe-my.sharepoint.com/:v:/g/personal/u202416903_upc_edu_pe/IQCv836zVxpPSKq1GJXNn9AGAb4NnYQsaf8xX-ggHyNf4SU?e=yGPKUb&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D)

**Resumen:**

La entrevistada es una profesional de psicología educativa y clínica que brinda atención particular en modalidad mixta, combinando sesiones virtuales y presenciales. En su práctica utiliza principalmente herramientas como Word, Excel, Canva y Google, además de recursos audiovisuales de YouTube y Facebook. Aunque reconoce los beneficios de las herramientas digitales, señala que todavía tiene dificultades para dominarlas y que anteriormente realizaba sus registros de manera manual.

Desde su experiencia, identifica que las pautas terapéuticas suelen perder continuidad en el hogar, especialmente durante las primeras semanas de intervención, debido a las dificultades de los padres para incorporar nuevas estrategias de crianza. Por ello, considera fundamental trabajar directamente con las familias y observar las dinámicas del hogar, incluyendo la participación de abuelos, niñeras y otros cuidadores. Para realizar el seguimiento, utiliza encuestas y registros diarios en Excel, donde los padres documentan las conductas y episodios del menor. También menciona que la elaboración de materiales visuales se ha facilitado gracias a la inteligencia artificial, aunque todavía requiere familiarizarse más con estas herramientas. Considera muy útil una solución digital que permita registrar información directamente, recibir los datos de manera rápida y centralizar las pautas terapéuticas para que todos los cuidadores sigan los mismos protocolos. Asimismo, propone incorporar espacios de comunidad donde padres y adolescentes con problemáticas similares puedan compartir experiencias y estrategias de apoyo.

#### 2.2.3. Análisis de entrevistas

**Segmento 2: Profesionales de la Salud Mental y Terapeutas Infantiles**

De las tres entrevistas realizadas, el 100% de los entrevistados son psicólogos y utilizan herramientas digitales en su práctica profesional. El 100% utiliza Google Calendar para organizar o gestionar sus citas y WhatsApp como medio de comunicación con las familias. Asimismo, los tres entrevistados utilizan herramientas o documentos digitales para gestionar información relacionada con sus pacientes.

En cuanto a los dispositivos, el 67% (2 de 3) trabaja principalmente con una laptop, mientras que el 67% (2 de 3) utiliza un iPhone para comunicarse y coordinar actividades. Respecto al navegador, el 67% (2 de 3) manifestó utilizar Google Chrome.

Respecto al seguimiento fuera de las sesiones, el 100% considera importante obtener información proporcionada por los padres o las familias para conocer lo que ocurre con el menor. Además, el 67% (2 de 3) menciona específicamente el uso de registros de episodios o conductas como mecanismo de seguimiento. El 100% identifica dificultades relacionadas con la continuidad de las estrategias terapéuticas en el hogar, asociadas principalmente a cambios en las rutinas, falta de continuidad o diferencias entre los cuidadores.

En relación con los materiales de apoyo, el 67% (2 de 3) señala dificultades para mantener materiales visuales o estrategias de apoyo actualizadas y utilizarlas de manera constante. Por otro lado, el 100% muestra una actitud favorable hacia una solución digital de apoyo, siempre que esta facilite el seguimiento y la comunicación con las familias. Entre las características mencionadas se encuentran la sencillez de uso (100%), la seguridad de la información (67%), la personalización según cada paciente (67%) y la posibilidad de facilitar la coordinación entre padres, cuidadores y profesionales (100%).

**Características principales para el arquetipo**

| Características                                | Resultado |
|------------------------------------------------|-----------|
| Uso de herramientas digitales                  | 100%      |
| Uso de Google Calendar                         | 100%      |
| Uso de WhatsApp                                | 100%      |
| Seguimiento mediante información de los padres | 100%      |
| Dificultades con la continuidad en el hogar    | 100%      |
| Interés en una solución digital                | 100%      |
| Uso de laptop                                  | 67%       |
| Uso de iPhone                                  | 67%       |
| Uso de Google Chrome                           | 67%       |
| Uso de registros de episodios                  | 67%       |
| Dificultades con materiales de apoyo           | 67%       |
| Necesidad de personalización                   | 67%       |
| Importancia de la seguridad                    | 67%       |
| Necesidad de coordinación entre cuidadores     | 100%      |

### 2.3. Needfinding

El Needfinding es un proceso de investigación centrado en identificar y comprender las necesidades, motivaciones, dificultades y expectativas de los usuarios. Su propósito es reconocer los problemas que experimentan en su contexto cotidiano y recopilar información que permita orientar el diseño de una solución tecnológica centrada en el usuario.
En el proyecto NeuroSync, este proceso se enfoca en dos segmentos objetivo: las familias y cuidadores de niños de 3 a 12 años con condiciones del neurodesarrollo, como TEA, TDAH y síndrome de Down, y los psicólogos o terapeutas infantiles que participan en su acompañamiento.
A partir de la información recopilada durante las entrevistas, se emplean cuatro herramientas de análisis: **User Personas, User Task Matrix, User Journey Mapping y Empathy Mapping**. Estas permiten representar las características de los usuarios, identificar sus principales actividades, analizar las dificultades que enfrentan y comprender sus experiencias, emociones y expectativas.
Los resultados obtenidos servirán como base para identificar oportunidades de mejora y definir los requerimientos funcionales de Kinemo, una plataforma web orientada a facilitar la organización de rutinas, el acceso a guías prácticas y la coordinación entre familias, cuidadores y profesionales autorizados.

### 2.3.1. User Personas

Los User Personas son representaciones ficticias de usuarios que reúnen características, objetivos, motivaciones, necesidades y frustraciones de un segmento específico. Esta herramienta permite comprender a quién está dirigida una solución y facilita la toma de decisiones durante el diseño de la experiencia de usuario.

Para NeuroSync, se desarrollan perfiles representativos de los segmentos objetivo: familias y cuidadores, quienes necesitan organizar el acompañamiento cotidiano del niño y mantener una comunicación coordinada con su red de apoyo; y psicólogos o terapeutas infantiles, quienes requieren compartir pautas de orientación y consultar información relevante sobre el seguimiento de sus pacientes. Estos perfiles permiten identificar las necesidades particulares de cada grupo y orientar el desarrollo de funcionalidades que respondan a sus responsabilidades y objetivos.

A continuación, se presentan los User Personas elaborados para el proyecto.

### User Persona 1: Andrea Ramírez

![User Persona de Andrea Ramírez](NeuroSync/assets/img/2_3_1-user-personas/Andrea-ramirez.png)

### User Persona 2: María Fernández

![User Persona de María Fernández](NeuroSync/assets/img/2_3_1-user-personas/Maria-fernandez.png)

### 2.3.2. User Task Matrix

En NeuroSync, esta herramienta permite analizar las actividades de las familias y cuidadores, como organizar rutinas, consultar pautas de acompañamiento, registrar observaciones y compartir información con otros integrantes de la red de cuidado. Asimismo, contempla las tareas de los psicólogos o terapeutas infantiles, como registrar indicaciones clínicas, revisar observaciones y consultar reportes de seguimiento.

La matriz contribuye a identificar las funcionalidades necesarias para cada tipo de usuario y establecer una base para la definición de historias de usuario y requerimientos funcionales.

A continuación, se presenta la User Task Matrix correspondiente a los segmentos objetivo de NeuroSync.

![User Task Matrix de NeuroSync](NeuroSync/assets/img/2_3_2-user-task-matrix/user-task-matrix.png)

### 2.3.3. User Journey Mapping

En NeuroSync, esta herramienta permite analizar la experiencia de las familias y cuidadores durante la búsqueda de orientación, la organización de rutinas y la coordinación con otros responsables del cuidado del niño. De igual manera, permite comprender el recorrido de los psicólogos o terapeutas infantiles al proporcionar pautas de acompañamiento y realizar el seguimiento de sus pacientes.

La representación de estos recorridos facilita la identificación de puntos de fricción y oportunidades de mejora, proporcionando información para diseñar una experiencia de usuario más clara, accesible y adaptada a las necesidades de cada segmento.

A continuación, se presentan los User Journey Maps elaborados para el proyecto.

![User Journey Map As-Is de Andrea Ramírez](NeuroSync/assets/img/2_3_3-user-journey-mapping/journey-map-andrea-ramirez.png)

![User Journey Map As-Is de María Fernández](NeuroSync/assets/img/2_3_3-user-journey-mapping/journey-map-maria-fernandez.png)

### 2.3.4. Empathy Mapping

En NeuroSync, esta herramienta se utiliza para representar las perspectivas de las familias y cuidadores, quienes deben coordinar diferentes responsabilidades relacionadas con el acompañamiento cotidiano del niño, así como las de los psicólogos o terapeutas infantiles, quienes necesitan proporcionar orientación y mantener un seguimiento organizado de sus pacientes.

Los mapas de empatía permiten reconocer posibles preocupaciones, expectativas y oportunidades de mejora para cada segmento. Esta información contribuye a orientar el diseño de una plataforma que facilite la organización de rutinas, el acceso a pautas de acompañamiento y la coordinación entre los integrantes de la red de cuidado.

A continuación, se presentan los Empathy Maps correspondientes a los perfiles de usuario definidos para NeuroSync.

![Empathy Map de Andrea Ramírez](NeuroSync/assets/img/2_3_4-empathy-mapping/empathy-andrea-ramirez.png)

![Empathy Map de María Fernández](NeuroSync/assets/img/2_3_4-empathy-mapping/empathy-maria-fernandez.png)

### 2.4. Big Picture Event Storming

El equipo llevó a cabo una sesión colaborativa de Big Picture Event Storming con el objetivo de comprender de manera integral el dominio de negocio de NeuroSync y los principales procesos que soportará la plataforma Kinemo. La dinámica se realizó de forma remota utilizando un board colaborativo en Miro, donde los miembros del equipo, tomando como insumo las necesidades identificadas previamente en las User Stories, fueron colocando notas de color naranja representando los hechos relevantes (Domain Events) que ocurren dentro del negocio, redactados en pasado y sin orden predefinido, siguiendo la técnica de "storm" característica de esta dinámica.

La sesión se organizó en dos pasos principales: primero la recopilación libre de eventos y, posteriormente, el refinamiento de los mismos para distinguir los verdaderos eventos de dominio de acciones de consulta.

**Paso 1 – Recopilación de Domain Events**

Durante esta primera etapa, el equipo se enfocó en generar la mayor cantidad de eventos posibles sin filtrar ni discutir su validez, cubriendo las principales funcionalidades identificadas en el backlog: identidad y acceso, perfil del niño, red de cuidado, rutinas y actividades, orientación clínica, observaciones y crisis, dashboard y reportes, y suscripciones y pagos.

Como resultado de esta recopilación libre se identificaron 42 eventos distribuidos en las ocho áreas funcionales mencionadas, agrupados visualmente en el board mediante clusters horizontales por color de post-it.

**Paso 2 – Refinamiento de Domain Events**

En la segunda etapa, el equipo revisó cada uno de los eventos recopilados para diferenciar los verdaderos Domain Events (cambios de estado relevantes para el negocio) de acciones que en realidad correspondían a consultas (Queries), como visualizar un perfil, visualizar una rutina, consultar una guía o filtrar observaciones.

Estos últimos fueron descartados del listado de eventos y quedaron marcados para ser retomados posteriormente como Queries en el Design-Level Event Storming.

Asimismo, se discutió y acordó que la Landing Page y la API RESTful no constituyen Bounded Contexts independientes, sino una superficie pública de interacción y una interfaz técnica de acceso a las capacidades del dominio, respectivamente.

Como resultado de este refinamiento, los eventos válidos quedaron agrupados en 5 clusters que sentaron la base para la posterior identificación de Bounded Contexts en el Design-Level Event Storming:

1. Identity & Access Management
2. Child Profile & Care Network Management
3. Crisis Alert Management
4. Clinical Guidance & Routine Management
5. Observation & Crisis History Management

**Enlace del Big Picture Event Storming:**

[Ver diagrama en Miro](https://miro.com/app/board/uXjVHkkYYow=/?share_link_id=268152052434)

### 2.5. Ubiquitous Language

El Ubiquitous Language de Kinemo establece un vocabulario común para representar los principales conceptos del dominio de NeuroSync, enfocado en la comunicación, coordinación y seguimiento del cuidado de niños con condiciones del neurodesarrollo.

Los términos definidos a continuación serán utilizados de manera consistente por los integrantes del equipo para describir las necesidades del negocio, las historias de usuario, los procesos identificados mediante Event Storming y el diseño de la solución.

Este vocabulario considera los cinco Bounded Contexts definidos para Kinemo: Identity & Access Management, Child Profile & Care Network Management, Crisis Alert Management, Clinical Guidance & Routine Management y Observation & Crisis History Management.

### Conceptos generales del dominio

**Neurodivergent Child**

Niño de entre 3 y 12 años que forma parte del contexto de atención de Kinemo y presenta una condición del neurodesarrollo como TEA, TDAH o síndrome de Down.

**Parent / Guardian**

Padre o tutor responsable del niño dentro de Kinemo. Puede administrar información del perfil, gestionar integrantes de la red de cuidado y configurar determinados recursos utilizados para el acompañamiento.

**Caregiver**

Persona que participa directamente en el cuidado cotidiano del niño. Puede consultar la información autorizada, seguir rutinas, utilizar guías de apoyo, comunicar episodios de desregulación y registrar observaciones.

**Psychologist**

Profesional autorizado que acompaña al niño desde el ámbito psicológico y puede consultar pacientes vinculados, redactar pautas clínicas, revisar observaciones y proporcionar retroalimentación a la familia.

**Patient**

Niño vinculado a la cuenta de un psicólogo dentro de su relación profesional de atención. El profesional puede consultar los pacientes asociados para acceder a sus pautas y observaciones.

### Identity & Access Management

**User Account**

Cuenta que identifica a una persona registrada en Kinemo y permite asociarla con sus responsabilidades dentro de la plataforma.

**User Role**

Función asignada a un usuario según su participación en el acompañamiento del niño. Permite diferenciar las responsabilidades de padres, cuidadores y profesionales.

**Access Permission**

Autorización que determina qué información o acciones puede consultar o realizar un usuario según su función dentro de Kinemo.

### Child Profile & Care Network Management

**Child Profile**

Conjunto de información del niño que permite a la red de cuidado conocer sus características, necesidades y formas de apoyo. Incluye información como preferencias, reguladores y detonantes.

**Care Network**

Conjunto de personas vinculadas al perfil de un niño que participan en su cuidado. Puede estar conformada por padres, tutores, cuidadores secundarios y profesionales autorizados.

**Care Network Member**

Persona que forma parte de la red de cuidado de un niño y posee determinados permisos para acceder a su información de acuerdo con su participación en el cuidado.

**Care Invitation**

Invitación enviada por un padre o tutor a otra persona para incorporarla a la red de cuidado del niño.

**Care Access**

Permiso otorgado a un integrante de la red de cuidado para acceder a la información del perfil del niño. Este acceso puede ser otorgado o revocado por el responsable correspondiente.

**Trigger**

Detonante identificado en el perfil del niño que puede provocar o contribuir a una situación de desregulación. Su conocimiento permite a los cuidadores anticipar determinadas situaciones y actuar de acuerdo con las pautas establecidas.

**Regulator**

Recurso, estrategia o elemento identificado como útil para favorecer la regulación del niño frente a determinadas situaciones.

### Crisis Alert Management

**Sensory Dysregulation**

Situación en la que el niño presenta dificultades para regularse frente a determinados estímulos o circunstancias y puede requerir estrategias de apoyo adaptadas a sus necesidades.

**Crisis**

Situación de desregulación emocional, conductual o sensorial durante la cual un cuidador puede necesitar consultar pautas individualizadas y coordinar acciones con otros integrantes autorizados de la red de cuidado.

**Crisis Alert**

Notificación digital generada para comunicar un episodio de desregulación a los integrantes autorizados de la red de cuidado del niño.

**Alert Activation**

Acción mediante la cual un cuidador inicia una alerta digital asociada al perfil del niño para informar sobre un episodio de desregulación.

**Alert Recipient**

Integrante autorizado de la red de cuidado que puede recibir una notificación relacionada con una alerta digital.

**Alert Notification**

Aviso generado a partir de una alerta digital para informar a los destinatarios autorizados sobre un episodio reportado.

**Alert Status**

Estado que permite identificar la situación de una alerta digital durante su gestión, desde su activación hasta su cierre.

**Alert Closure**

Acción mediante la cual una alerta digital se da por finalizada, dejando constancia de que ya no requiere permanecer activa.

### Clinical Guidance & Routine Management

**Practical Guide**

Guía de apoyo que contiene instrucciones organizadas para orientar al cuidador frente a una determinada situación o necesidad del niño.

**Clinical Guideline**

Directriz de acompañamiento proporcionada o validada por un psicólogo o profesional autorizado y asociada al niño para que pueda ser consultada por los cuidadores responsables.

**Routine**

Secuencia estructurada de actividades organizada para establecer y mantener la jornada cotidiana del niño.

**Activity**

Acción individual que forma parte de una rutina. Cada actividad puede tener un orden y una duración estimada dentro de la secuencia diaria.

**Visual Support**

Imagen o pictograma personalizado utilizado para representar una actividad y facilitar su comprensión durante la ejecución de una rutina.

**Transition**

Cambio de una actividad hacia la siguiente dentro de una rutina. Kinemo contempla recursos que permiten anticipar este cambio.

**Transition Timer**

Temporizador utilizado durante una rutina para ayudar al niño a anticipar el cambio hacia la siguiente actividad.

**Visual Alert**

Señal utilizada para comunicar al cuidador o al niño la finalización de un temporizador. Se diferencia de Crisis Alert porque no representa una notificación sobre un episodio de desregulación dirigida a la red de cuidado.

### Observation & Crisis History Management

**Observation**

Registro realizado por un cuidador sobre una situación, incidente o hecho relevante ocurrido durante el cuidado cotidiano del niño. La observación queda asociada al niño, al autor y a la fecha correspondiente.

**Incident**

Situación ocurrida durante el día del niño que puede registrarse mediante una observación para dejar constancia de lo sucedido y facilitar su seguimiento.

**Crisis Episode**

Episodio de desregulación emocional, conductual o sensorial que puede ser documentado para conservar información relevante sobre lo ocurrido y facilitar su seguimiento.

**Crisis Severity**

Nivel de intensidad asignado a un episodio de desregulación registrado. Kinemo contempla los niveles leve, moderado y severo para organizar la información y facilitar su posterior consulta.

**Evidence**

Fotografía u otro soporte visual asociado a una observación para aportar mayor contexto sobre la situación registrada.

**Psychologist Comment**

Retroalimentación registrada por un psicólogo autorizado sobre una observación realizada por la familia o los cuidadores.

**Observation History**

Conjunto de observaciones registradas sobre el niño que permite consultar y analizar situaciones ocurridas a lo largo del tiempo.

**Crisis History**

Conjunto de episodios de desregulación registrados que permite consultar antecedentes, observaciones y otra información relevante para el seguimiento del niño.

## Capítulo III: Requirements Specification

### 3.1. User Stories

Las historias de usuario de NeuroSync describen las necesidades que la plataforma busca atender desde la perspectiva de sus usuarios: padres, familiares, cuidadores y psicólogos. Su propósito es orientar el desarrollo de una aplicación web que facilite el acceso a guías prácticas, la organización de rutinas y la comunicación de indicaciones para el acompañamiento cotidiano del niño.

Se organizan en dos grupos: historias de la landing page e historias de la interfaz de la aplicación web. La landing page presenta la propuesta de valor y facilita el acceso al producto; la aplicación reúne las herramientas que utilizará la red de cuidado.

Las siguientes historias describen los requisitos y escenarios de aceptación de Kinemo.


| Epic / Story ID  | Título                                         | Descripción                                                                                                                                 | Criterios de aceptación                                                                                                                                                                                                                                                                                                                                                                        | Relacionado con (Epic ID)  |
|------------------|------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------|
| EP01             | Landing Page y Contenido Público               | Como visitante, deseo conocer la propuesta de valor y los beneficios de Kinemo para decidir si utilizar la plataforma.                      | **Escenario 1:** Dado que el visitante accede al sitio público, cuando consulta la información disponible, entonces se presentan la propuesta de valor, los beneficios y los accesos a la aplicación.<br>**Escenario 2:** Dado que la información solicitada no está disponible, cuando el visitante intenta consultarla, entonces se informa la situación sin mostrar información incorrecta. | -                          |
| EP02             | Gestión de identidades y accesos               | Como usuario, deseo administrar mi identidad y acceder de forma segura a Kinemo para proteger la información autorizada.                    | **Escenario 1:** Dado que el usuario proporciona información válida, cuando solicita registrarse o autenticarse, entonces se valida su identidad y se aplican los permisos correspondientes.<br>**Escenario 2:** Dado que la información proporcionada es inválida, cuando solicita acceder, entonces se rechaza la operación y se informa el resultado.                                       | -                          |
| EP03             | Gestión del perfil infantil y red de cuidado   | Como padre o tutor, deseo administrar el perfil infantil y su red de cuidado para coordinar el acceso autorizado a la información del niño. | **Escenario 1:** Dado que el tutor dispone de permisos, cuando gestiona los datos del niño o su red de cuidado, entonces se guardan los cambios autorizados.<br>**Escenario 2:** Dado que un usuario no dispone de permisos, cuando intenta modificar información, entonces se rechaza la operación.                                                                                           | -                          |
| EP04             | Gestión de alertas de crisis                   | Como cuidador autorizado, deseo gestionar alertas de crisis para comunicar oportunamente los episodios a la red de cuidado.                 | **Escenario 1:** Dado que el cuidador está autorizado, cuando activa una alerta, entonces se registra el episodio y se gestiona su notificación.<br>**Escenario 2:** Dado que el usuario no está autorizado, cuando intenta gestionar una alerta, entonces se rechaza la operación.                                                                                                            | -                          |
| EP05             | Orientación clínica y gestión de rutinas       | Como cuidador o profesional autorizado, deseo gestionar pautas y rutinas para proporcionar un acompañamiento cotidiano estructurado.        | **Escenario 1:** Dado que el usuario cuenta con autorización, cuando consulta o administra pautas y rutinas, entonces se muestra o actualiza la información permitida.<br>**Escenario 2:** Dado que el usuario carece de permisos, cuando intenta modificar información restringida, entonces se rechaza la operación.                                                                         | -                          |
| EP06             | Gestión de observaciones e historial de crisis | Como cuidador o profesional autorizado, deseo registrar y consultar observaciones e incidentes para facilitar el seguimiento del niño.      | **Escenario 1:** Dado que el usuario está autorizado, cuando registra o consulta observaciones, entonces se procesa la información asociada al niño.<br>**Escenario 2:** Dado que el usuario no está autorizado, cuando solicita información restringida, entonces se deniega el acceso.                                                                                                       | -                          |
| EP07             | API RESTful e infraestructura técnica          | Como Developer, deseo disponer de servicios RESTful para integrar los componentes de Kinemo mediante operaciones seguras y consistentes.    | **Escenario 1:** Dado que un cliente realiza una solicitud válida y autorizada, cuando el servicio la procesa, entonces devuelve una respuesta JSON y un código HTTP apropiado.<br>**Escenario 2:** Dado que la solicitud es inválida o no autorizada, cuando se procesa, entonces se devuelve el error correspondiente sin realizar modificaciones indebidas.                                 | -                          |
| US01             | Visualización de propuesta de valor            | Como visitante, deseo conocer el propósito de Kinemo para entender su utilidad para la red de cuidado.                                      | **Escenario 1:** Dado que el visitante accede al sitio público, cuando consulta la información inicial, entonces se presentan la misión y las funcionalidades principales.<br>**Escenario 2:** Dado que el contenido no está disponible, cuando el visitante lo consulta, entonces se informa que no está disponible sin mostrar datos incorrectos.                                            | EP01                       |
| US02             | Beneficios por segmento                        | Como visitante, deseo consultar los beneficios según mi segmento para identificar el valor de Kinemo para mi rol.                           | **Escenario 1:** Dado que existen beneficios para los segmentos, cuando el visitante consulta uno, entonces se muestran los beneficios correspondientes.<br>**Escenario 2:** Dado que se solicita un segmento no reconocido, cuando se procesa la consulta, entonces se rechaza la selección y se mantienen los segmentos válidos.                                                             | EP01                       |
| US03             | Preguntas frecuentes                           | Como visitante, deseo consultar respuestas a preguntas frecuentes para resolver dudas sobre el servicio.                                    | **Escenario 1:** Dado que existen preguntas frecuentes publicadas, cuando el visitante consulta una pregunta, entonces se presenta su respuesta.<br>**Escenario 2:** Dado que no existen preguntas publicadas, cuando se consulta la sección, entonces se informa que no hay preguntas disponibles.                                                                                            | EP01                       |
| US04             | Redirección a la aplicación web                | Como visitante, deseo acceder al registro o al inicio de sesión para comenzar a utilizar Kinemo.                                            | **Escenario 1:** Dado que el visitante elige registrarse, cuando solicita el acceso, entonces se dirige a la ruta de registro.<br>**Escenario 2:** Dado que el visitante elige iniciar sesión, cuando solicita el acceso, entonces se dirige a la ruta de autenticación.                                                                                                                       | EP01                       |
| US05             | Formulario de registro                         | Como usuario no registrado, deseo crear una cuenta con un rol válido para acceder a Kinemo.                                                 | **Escenario 1:** Dado que el usuario proporciona datos válidos y un correo no registrado, cuando solicita crear la cuenta, entonces se registra con un rol permitido.<br>**Escenario 2:** Dado que el correo ya está registrado, cuando intenta registrarse nuevamente, entonces se rechaza el registro duplicado.                                                                             | EP02                       |
| US06             | Validación de registro                         | Como usuario no registrado, deseo recibir validación de mis datos para corregir información incorrecta.                                     | **Escenario 1:** Dado que los datos tienen un formato válido, cuando se solicita el registro, entonces se aceptan para su procesamiento.<br>**Escenario 2:** Dado que faltan campos obligatorios o hay valores inválidos, cuando se solicita el registro, entonces se rechaza y se identifican los errores.                                                                                    | EP02                       |
| US07             | Inicio de sesión                               | Como usuario registrado, deseo autenticarme con mis credenciales para acceder a mis funciones autorizadas.                                  | **Escenario 1:** Dado que la cuenta está activa y las credenciales son válidas, cuando solicita autenticarse, entonces se establece una sesión.<br>**Escenario 2:** Dado que las credenciales son incorrectas, cuando intenta autenticarse, entonces se rechaza el acceso.                                                                                                                     | EP02                       |
| US08             | Panel principal de rutinas                     | Como cuidador autorizado, deseo consultar las actividades del niño para identificar sus tareas pendientes.                                  | **Escenario 1:** Dado que existen actividades programadas y el cuidador tiene acceso, cuando consulta el resumen, entonces se muestran las actividades y sus estados.<br>**Escenario 2:** Dado que no existen actividades para el periodo, cuando consulta el resumen, entonces se devuelve una colección vacía.                                                                               | EP05                       |
| US09             | Perfil clínico del niño                        | Como cuidador autorizado, deseo consultar las necesidades y preferencias del niño para adaptar el acompañamiento.                           | **Escenario 1:** Dado que el cuidador tiene permisos sobre el perfil, cuando consulta sus datos, entonces se presentan los datos autorizados, detonantes y reguladores.<br>**Escenario 2:** Dado que carece de permisos, cuando solicita consultar el perfil, entonces se deniega el acceso.                                                                                                   | EP03                       |
| US10             | Edición del perfil del niño                    | Como padre o tutor, deseo actualizar los datos del niño para mantener un perfil vigente.                                                    | **Escenario 1:** Dado que el tutor tiene permisos y proporciona datos válidos, cuando solicita actualizar el perfil, entonces los cambios quedan guardados.<br>**Escenario 2:** Dado que los datos incumplen las validaciones, cuando intenta actualizar el perfil, entonces se rechazan y se conserva la información anterior.                                                                | EP03                       |
| US11             | Búsqueda de guías prácticas                    | Como cuidador autorizado, deseo buscar guías por término o categoría para encontrar orientaciones pertinentes.                              | **Escenario 1:** Dado que existen guías coincidentes, cuando el cuidador realiza una búsqueda, entonces se muestran las guías correspondientes.<br>**Escenario 2:** Dado que no existen coincidencias, cuando realiza la búsqueda, entonces se informa que no hay resultados.                                                                                                                  | EP05                       |
| US12             | Consulta de guía rápida                        | Como cuidador autorizado, deseo consultar una guía general de uso de Kinemo y distinguirla de las pautas individuales del profesional.                         | **Escenario 1:** Dado que existe una guía general publicada y el usuario tiene acceso al perfil seleccionado, cuando la consulta, entonces se presentan sus pasos en orden.<br>**Escenario 2:** Dado que el usuario no tiene acceso al perfil seleccionado o la guía no está publicada, cuando intenta consultarla, entonces se restringe el acceso.                                                                                  | EP05                       |
| US13             | Visualización de rutina                        | Como cuidador autorizado, deseo consultar la secuencia diaria y sus apoyos visuales para anticipar las actividades.                         | **Escenario 1:** Dado que existe una rutina programada, cuando se consulta la fecha, entonces se muestra la secuencia ordenada con sus apoyos visuales.<br>**Escenario 2:** Dado que no existe una rutina asignada, cuando se consulta la fecha, entonces se informa que no hay actividades.                                                                                                   | EP05                       |
| US14             | Marcado de actividad completada                | Como cuidador autorizado, deseo marcar actividades realizadas para mantener el avance de la rutina.                                         | **Escenario 1:** Dado que una actividad está pendiente, cuando el cuidador la completa, entonces cambia su estado y se conserva la hora de actualización.<br>**Escenario 2:** Dado que ya está completada, cuando intenta completarla nuevamente, entonces no se duplica el registro.                                                                                                          | EP05                       |
| US15             | Creación de rutina                             | Como padre, tutor o profesional autorizado, deseo crear una rutina personalizada para organizar el día del niño.                            | **Escenario 1:** Dado que el usuario está autorizado y proporciona una secuencia válida, cuando guarda la rutina, entonces se crea y se asocia al niño.<br>**Escenario 2:** Dado que faltan actividades obligatorias, cuando intenta guardarla, entonces se rechaza la creación.                                                                                                               | EP05                       |
| US16             | Temporizador de transición                     | Como cuidador autorizado, deseo activar un temporizador para una actividad para anticipar cambios de rutina.                                | **Escenario 1:** Dado que existe una duración positiva configurada, cuando inicia el temporizador, entonces comienza la cuenta regresiva y se emite el aviso configurado.<br>**Escenario 2:** Dado que la duración es inválida, cuando intenta iniciarlo, entonces se impide su ejecución.                                                                                                     | EP05                       |
| US17             | Registro de observación                        | Como cuidador autorizado, deseo registrar una observación del niño para facilitar el seguimiento.                                           | **Escenario 1:** Dado que el cuidador tiene acceso y registra información válida, cuando guarda la observación, entonces se almacena con niño, autor y fecha.<br>**Escenario 2:** Dado que falta información obligatoria, cuando intenta registrar la observación, entonces se rechaza la operación.                                                                                           | EP06                       |
| US18             | Visualización de red de cuidado                | Como padre o tutor, deseo consultar los miembros de la red para conocer sus permisos de acceso.                                             | **Escenario 1:** Dado que el tutor está autorizado, cuando consulta la red, entonces se muestran los integrantes y sus permisos.<br>**Escenario 2:** Dado que un tercero no autorizado intenta consultar la red, cuando solicita sus integrantes, entonces se deniega el acceso.                                                                                                               | EP03                       |
| US19             | Redacción de pautas clínicas                   | Como psicólogo autorizado, deseo registrar pautas individualizadas para orientar a los cuidadores.                                          | **Escenario 1:** Dado que el profesional está vinculado al niño y proporciona una pauta válida, cuando la registra, entonces se guarda como borrador visible para su autor; al publicarla queda disponible para la familia y los cuidadores autorizados.<br>**Escenario 2:** Dado que un usuario sin rol profesional intenta registrar una pauta, cuando realiza la solicitud, entonces se rechaza por falta de permisos.                                                  | EP05                       |
| US20             | Recuperación de contraseña                     | Como usuario registrado, deseo restablecer mi contraseña para recuperar mi acceso.                                                          | **Escenario 1:** Dado que existe una cuenta asociada al correo, cuando solicita recuperar su contraseña, entonces se genera un enlace temporal y se envían instrucciones.<br>**Escenario 2:** Dado que el enlace está vencido, cuando intenta utilizarlo, entonces se rechaza y se solicita uno nuevo.                                                                                         | EP02                       |
| US21             | Edición de perfil de usuario                   | Como usuario autenticado, deseo actualizar mis datos de contacto para mantener mi cuenta vigente.                                           | **Escenario 1:** Dado que el usuario proporciona datos válidos para su cuenta, cuando solicita actualizarlos, entonces se guardan los cambios.<br>**Escenario 2:** Dado que intenta modificar una cuenta ajena, cuando solicita la actualización, entonces se rechaza por falta de autorización.                                                                                               | EP02                       |
| US22             | Cierre de sesión seguro                        | Como usuario autenticado, deseo finalizar mi sesión para impedir su reutilización no autorizada.                                            | **Escenario 1:** Dado que existe una sesión activa, cuando el usuario la cierra, entonces queda invalidada.<br>**Escenario 2:** Dado que una sesión fue invalidada, cuando se intenta acceder a recursos protegidos, entonces se rechaza la solicitud.                                                                                                                                         | EP02                       |
| US23             | Invitación a red de cuidado                    | Como padre o tutor, deseo invitar cuidadores y autorizar directamente a profesionales registrados para ampliar la red de cuidado.                                                | **Escenario 1:** Dado que el tutor tiene permisos, cuando invita a un cuidador se registra una invitación pendiente; cuando autoriza una cuenta de psicología registrada se activa la asignación sin aceptación adicional.<br>**Escenario 2:** Dado que existe una invitación pendiente para el mismo destinatario, cuando intenta duplicarla, entonces se evita la duplicación.                                                                                | EP03                       |
| US24             | Aceptación de invitación                       | Como cuidador invitado, deseo aceptar una invitación para vincularme al niño autorizado.                                      | **Escenario 1:** Dado que la invitación es válida y vigente, cuando se acepta, entonces el usuario queda vinculado con los permisos asignados.<br>**Escenario 2:** Dado que la invitación está vencida o revocada, cuando intenta aceptarla, entonces se rechaza la vinculación.                                                                                                               | EP03                       |
| US25             | Revocación de accesos                          | Como padre o tutor, deseo revocar permisos de un integrante para proteger los datos del niño.                                               | **Escenario 1:** Dado que el tutor administra la red, cuando retira a un integrante, entonces se revocan sus permisos.<br>**Escenario 2:** Dado que un usuario sin permisos intenta revocar accesos, cuando solicita la operación, entonces se deniega.                                                                                                                                        | EP03                       |
| US26             | Visualización de pacientes                     | Como psicólogo autorizado, deseo consultar los niños vinculados a mi cuenta para realizar seguimiento autorizado.                           | **Escenario 1:** Dado que el profesional tiene vínculos vigentes, cuando consulta sus pacientes, entonces se muestran únicamente los niños autorizados.<br>**Escenario 2:** Dado que no tiene pacientes vinculados, cuando realiza la consulta, entonces se devuelve un listado vacío.                                                                                                         | EP03                       |
| US27             | Subida de apoyos visuales                      | Como padre, tutor o profesional autorizado, deseo incorporar imágenes o pictogramas para personalizar las actividades.                      | **Escenario 1:** Dado que el usuario está autorizado y el archivo cumple las restricciones, cuando lo carga, entonces queda disponible para asociarlo a actividades.<br>**Escenario 2:** Dado que el archivo incumple el formato o tamaño permitido, cuando intenta cargarlo, entonces se rechaza.                                                                                             | EP05                       |
| US28             | Duplicación de rutinas                         | Como padre o tutor, deseo duplicar una rutina existente para reutilizar su estructura.                                                      | **Escenario 1:** Dado que el tutor tiene permisos sobre la rutina, cuando solicita duplicarla, entonces se crea una copia independiente.<br>**Escenario 2:** Dado que carece de acceso a la rutina original, cuando intenta duplicarla, entonces se deniega la operación.                                                                                                                      | EP05                       |
| US29             | Eliminación de rutinas                         | Como padre o tutor, deseo retirar rutinas que ya no se usan para mantener ordenada la planificación.                                        | **Escenario 1:** Dado que el tutor administra una rutina activa, cuando solicita eliminarla, entonces queda inactiva.<br>**Escenario 2:** Dado que la rutina ya está inactiva, cuando intenta eliminarla nuevamente, entonces se mantiene su estado.                                                                                                                                           | EP05                       |
| US30             | Marcado de actividad omitida                   | Como cuidador autorizado, deseo registrar una actividad omitida para reflejar cambios en la ejecución.                                      | **Escenario 1:** Dado que una actividad está pendiente, cuando se marca como omitida, entonces se actualiza su estado.<br>**Escenario 2:** Dado que ya está completada, cuando intenta marcarla como omitida, entonces se impiden estados contradictorios.                                                                                                                                     | EP05                       |
| US31             | Configuración de avisos del temporizador       | Como cuidador autorizado, deseo elegir avisos visuales o sonoros para adaptarlos a la sensibilidad del niño.                                | **Escenario 1:** Dado que existen modos configurables, cuando el cuidador selecciona uno válido, entonces se guarda la preferencia.<br>**Escenario 2:** Dado que selecciona un modo inexistente, cuando intenta guardarlo, entonces se rechaza el valor.                                                                                                                                       | EP05                       |
| US32             | Categorización de crisis                       | Como cuidador autorizado, deseo clasificar la intensidad de una crisis registrada para facilitar el análisis del historial.                 | **Escenario 1:** Dado que el cuidador selecciona una categoría válida, cuando registra el incidente, entonces se guarda la intensidad asociada.<br>**Escenario 2:** Dado que la categoría no está permitida, cuando intenta registrar el incidente, entonces se rechaza el valor.                                                                                                              | EP06                       |
| US33             | Adjuntar evidencia visual                      | Como cuidador autorizado, deseo vincular evidencia a una observación para aportar contexto para su seguimiento.                             | **Escenario 1:** Dado que existe una observación accesible y un archivo válido, cuando se adjunta, entonces queda vinculado a la observación.<br>**Escenario 2:** Dado que el archivo incumple las restricciones, cuando intenta adjuntarse, entonces se rechaza sin modificar la observación.                                                                                                 | EP06                       |
| US34             | Comentarios del psicólogo                      | Como psicólogo autorizado, deseo comentar observaciones de cuidadores para ofrecer retroalimentación profesional.                           | **Escenario 1:** Dado que el psicólogo tiene acceso y proporciona un comentario válido, cuando lo registra, entonces queda asociado al autor y fecha.<br>**Escenario 2:** Dado que un usuario no autorizado intenta comentar, cuando solicita la operación, entonces se deniega.                                                                                                               | EP06                       |
| US35             | Filtro de observaciones e historial de crisis  | Como psicólogo autorizado, deseo filtrar registros por fecha, tipo o intensidad para consultar eventos relevantes.                          | **Escenario 1:** Dado que existen registros coincidentes, cuando el profesional aplica filtros, entonces se devuelven los registros correspondientes.<br>**Escenario 2:** Dado que no hay coincidencias, cuando se aplica el filtro, entonces se devuelve una colección vacía.                                                                                                                 | EP06                       |
| US36             | Exportación de reporte                         | Como psicólogo autorizado, deseo exportar observaciones e historial para apoyar el seguimiento profesional.                                 | **Escenario 1:** Dado que el profesional tiene acceso y selecciona un periodo válido, cuando solicita exportar, entonces se genera un reporte PDF con registros autorizados.<br>**Escenario 2:** Dado que intenta exportar información de un niño no vinculado, cuando realiza la solicitud, entonces se deniega la exportación.                                                               | EP06                       |
| US37             | Endpoint POST Registro de Usuario              | Como Developer, deseo implementar el registro REST de cuentas para permitir la creación segura de usuarios.                                 | **Escenario 1:** Dado que se envía POST con datos válidos y correo único, cuando la API procesa la solicitud, entonces responde HTTP 201 Created sin exponer contraseñas.<br>**Escenario 2:** Dado que el correo ya existe, cuando se realiza POST, entonces responde HTTP 409 Conflict.                                                                                                       | EP07                       |
| US38             | Endpoint POST Autenticación                    | Como Developer, deseo implementar un endpoint de autenticación para permitir sesiones autenticadas.                                         | **Escenario 1:** Dado que se envían credenciales válidas, cuando la API las verifica, entonces responde HTTP 200 OK con un token válido.<br>**Escenario 2:** Dado que las credenciales son inválidas, cuando la API procesa la solicitud, entonces responde HTTP 401 Unauthorized sin token.                                                                                                   | EP07                       |
| US39             | Endpoint GET Perfil del Niño                   | Como Developer, deseo implementar la consulta REST del perfil infantil para exponer datos autorizados.                                      | **Escenario 1:** Dado que el cliente está autorizado, cuando solicita GET del perfil, entonces la API responde HTTP 200 OK con el JSON correspondiente.<br>**Escenario 2:** Dado que el cliente no tiene acceso al niño, cuando solicita el perfil, entonces responde HTTP 403 Forbidden.                                                                                                      | EP07                       |
| US40             | Endpoint PUT Actualización de Perfil           | Como Developer, deseo implementar la actualización REST del niño para mantener datos actualizados.                                          | **Escenario 1:** Dado que el cliente autorizado envía datos válidos, cuando realiza PUT, entonces la API responde HTTP 200 OK con el recurso actualizado.<br>**Escenario 2:** Dado que los campos son inválidos, cuando realiza PUT, entonces responde HTTP 400 Bad Request y conserva la información anterior.                                                                                | EP07                       |
| US41             | Endpoint GET Rutinas                           | Como Developer, deseo implementar la consulta REST de rutinas para entregar actividades de cada niño.                                       | **Escenario 1:** Dado que el cliente está autorizado, cuando solicita GET de rutinas, entonces responde HTTP 200 OK con una colección JSON.<br>**Escenario 2:** Dado que no tiene permisos sobre el niño, cuando solicita GET, entonces responde HTTP 403 Forbidden.                                                                                                                           | EP07                       |
| US42             | Endpoint POST Crear Rutina                     | Como Developer, deseo implementar la creación REST de rutinas para registrar planificación personalizada.                                   | **Escenario 1:** Dado que el cliente autorizado envía una rutina válida, cuando realiza POST, entonces la API responde HTTP 201 Created con el identificador.<br>**Escenario 2:** Dado que faltan actividades obligatorias, cuando se procesa POST, entonces responde HTTP 400 Bad Request.                                                                                                    | EP07                       |
| US43             | Endpoint DELETE Eliminar Rutina                | Como Developer, deseo implementar la desactivación REST de rutinas para retirar planificación no vigente.                                   | **Escenario 1:** Dado que el cliente está autorizado y la rutina está activa, cuando realiza DELETE, entonces responde HTTP 204 No Content.<br>**Escenario 2:** Dado que la rutina no existe, cuando realiza DELETE, entonces responde HTTP 404 Not Found.                                                                                                                                     | EP07                       |
| US44             | Endpoint POST Observaciones                    | Como Developer, deseo implementar el registro REST de observaciones para conservar información de seguimiento.                              | **Escenario 1:** Dado que el cliente autorizado envía una observación válida, cuando realiza POST, entonces la API responde HTTP 201 Created con su identificador.<br>**Escenario 2:** Dado que la observación está incompleta, cuando realiza POST, entonces responde HTTP 400 Bad Request.                                                                                                   | EP07                       |
| US45             | Endpoint GET Filtro de Observaciones           | Como Developer, deseo implementar consultas REST filtradas para recuperar observaciones según criterios.                                    | **Escenario 1:** Dado que el cliente autorizado proporciona filtros válidos, cuando realiza GET, entonces responde HTTP 200 OK con resultados filtrados.<br>**Escenario 2:** Dado que el rango de fechas es inválido, cuando realiza GET, entonces responde HTTP 400 Bad Request.                                                                                                              | EP07                       |
| US46             | Endpoint POST Pautas Clínicas                  | Como Developer, deseo implementar el registro REST de pautas clínicas para almacenar recomendaciones profesionales.                         | **Escenario 1:** Dado que un profesional autorizado envía una pauta válida, cuando realiza POST, entonces la API responde HTTP 201 Created.<br>**Escenario 2:** Dado que el cliente no tiene rol profesional autorizado, cuando realiza POST, entonces responde HTTP 403 Forbidden.                                                                                                            | EP07                       |
| US47             | Endpoint POST Invitación Red                   | Como Developer, deseo implementar invitaciones REST a la red de cuidado para permitir vínculos autorizados.                                 | **Escenario 1:** Dado que el tutor autorizado envía un destinatario válido, cuando realiza POST, entonces responde HTTP 201 Created con estado pendiente.<br>**Escenario 2:** Dado que existe una invitación pendiente duplicada, cuando realiza POST, entonces responde HTTP 409 Conflict.                                                                                                    | EP07                       |
| US48             | Endpoint DELETE Integrante Red                 | Como Developer, deseo implementar la revocación REST de integrantes para administrar permisos de acceso.                                    | **Escenario 1:** Dado que el tutor autorizado solicita revocar una vinculación, cuando realiza DELETE, entonces responde HTTP 204 No Content.<br>**Escenario 2:** Dado que el solicitante no tiene permisos, cuando realiza DELETE, entonces responde HTTP 403 Forbidden.                                                                                                                      | EP07                       |
| US49             | Integración API de notificaciones de crisis    | Como Developer, deseo integrar el envío de alertas con un proveedor externo para notificar a cuidadores autorizados.                        | **Escenario 1:** Dado que BC03 genera una alerta y el proveedor acepta la solicitud, cuando se envía la notificación, entonces se registra el envío como aceptado sin afirmar su entrega final.<br>**Escenario 2:** Dado que el proveedor devuelve un error, cuando se intenta notificar, entonces se registra el fallo sin marcar la operación como exitosa.                                  | EP07                       |
| US50             | Activación de alerta de crisis                 | Como cuidador autorizado, deseo activar una alerta de crisis para avisar a la red de cuidado.                                               | **Escenario 1:** Dado que el cuidador está autorizado sobre el niño, cuando activa una alerta, entonces se crea un registro activo con niño, autor y fecha.<br>**Escenario 2:** Dado que carece de permisos, cuando intenta activar una alerta, entonces se rechaza su creación.                                                                                                               | EP04                       |
| US51             | Notificación de crisis                         | Como padre o cuidador autorizado, deseo recibir alertas del niño para enterarme de una crisis a tiempo.                                     | **Escenario 1:** Dado que se activa una alerta con destinatarios autorizados, cuando se procesan las notificaciones, entonces se solicita notificar solamente a dichas personas.<br>**Escenario 2:** Dado que un integrante perdió su autorización, cuando se genera una alerta, entonces no se incluye como destinatario.                                                                     | EP04                       |
| US52             | Consulta del estado de alerta                  | Como integrante autorizado de la red de cuidado, deseo conocer el estado de una alerta para coordinar la atención.                          | **Escenario 1:** Dado que existe una alerta y el usuario tiene permisos, cuando consulta su estado, entonces se devuelve la información y fecha de actualización.<br>**Escenario 2:** Dado que no tiene autorización, cuando consulta la alerta, entonces se deniega el acceso.                                                                                                                | EP04                       |
| US53             | Finalización de alerta de crisis               | Como cuidador autorizado, deseo cerrar una alerta atendida para mantener actualizada su situación.                                          | **Escenario 1:** Dado que existe una alerta activa y el cuidador está autorizado, cuando solicita cerrarla, entonces se actualiza su estado y fecha de cierre.<br>**Escenario 2:** Dado que la alerta ya está cerrada o el usuario no tiene autorización, cuando intenta finalizarla, entonces no se realiza un cierre indebido.                                                               | EP04                       |

### 3.2 Impact Mapping

El Impact Mapping es una herramienta que permite relacionar los objetivos del negocio con los actores involucrados, los cambios de comportamiento esperados y las funcionalidades necesarias para alcanzarlos.

En NeuroSync, esta herramienta permite identificar cómo las familias y cuidadores, así como los psicólogos o terapeutas infantiles, contribuyen al objetivo de mejorar la organización del acompañamiento y la coordinación de la red de cuidado del niño.

**Impact Mapping de NeuroSync**

![Impact Mapping de NeuroSync](NeuroSync/assets/img/3_2-impact-mapping/Impact-map.png)

### 3.3. Product Backlog

El Product Backlog de NeuroSync reúne las historias de usuario identificadas para el desarrollo de Kinemo, organizadas según su prioridad y valor para el negocio. Cada historia representa una necesidad funcional o técnica asociada con los objetivos de la plataforma y cuenta con una estimación de esfuerzo expresada en Story Points.

La priorización considera principalmente las funcionalidades que permiten mejorar la comunicación y coordinación entre cuidadores durante episodios de desregulación, así como el acceso a pautas individualizadas y el registro de observaciones para facilitar el seguimiento del niño.

Asimismo, se incluyen las historias correspondientes a la Landing Page, la gestión de identidades y accesos, los perfiles infantiles, las rutinas de apoyo y los servicios RESTful necesarios para integrar los componentes de Kinemo.

Las historias relacionadas con alertas digitales, redes de cuidado y pautas individualizadas reciben especial atención debido a su vinculación con el problema central identificado durante el proceso Lean UX.

Las estimaciones de Story Points utilizan la escala 1, 2, 3, 5 y 8, y podrán ajustarse durante la planificación de los sprints según la complejidad y las dependencias identificadas por el equipo.

A continuación, se presenta el Product Backlog actualizado del proyecto.

| # Orden  | User Story ID  | Título                                      | Descripción                                                                                                            | Story Points  |
|----------|----------------|---------------------------------------------|------------------------------------------------------------------------------------------------------------------------|---------------|
| 1        | US01           | Visualización de propuesta de valor         | Como visitante, deseo conocer el propósito de Kinemo para entender su utilidad para la red de cuidado.                 | 3             |
| 2        | US02           | Beneficios por segmento                     | Como visitante, deseo consultar los beneficios según mi segmento para identificar el valor de Kinemo para mi rol.      | 3             |
| 3        | US04           | Redirección a la aplicación web             | Como visitante, deseo acceder al registro o al inicio de sesión para comenzar a utilizar Kinemo.                       | 2             |
| 4        | US50           | Activación de alerta de crisis              | Como cuidador autorizado, deseo activar una alerta de crisis para avisar a la red de cuidado.                          | 5             |
| 5        | US51           | Notificación de crisis                      | Como padre o cuidador autorizado, deseo recibir alertas del niño para enterarme oportunamente de una crisis.           | 5             |
| 6        | US52           | Consulta del estado de alerta               | Como integrante autorizado de la red de cuidado, deseo conocer el estado de una alerta para coordinar la atención.     | 3             |
| 7        | US53           | Finalización de alerta de crisis            | Como cuidador autorizado, deseo cerrar una alerta atendida para mantener actualizada su situación.                     | 3             |
| 8        | US09           | Perfil clínico del niño                     | Como cuidador autorizado, deseo consultar las necesidades y preferencias del niño para adaptar su acompañamiento.      | 5             |
| 9        | US12           | Consulta de guía rápida                     | Como cuidador autorizado, deseo consultar guías generales de uso y distinguirlas de las pautas individuales.             | 5             |
| 10       | US19           | Redacción de pautas clínicas                | Como psicólogo autorizado, deseo registrar pautas individualizadas para orientar a los cuidadores.                     | 5             |
| 11       | US23           | Invitación a red de cuidado                 | Como padre o tutor, deseo invitar cuidadores y autorizar directamente a profesionales registrados para ampliar la red de cuidado.                           | 5             |
| 12       | US24           | Aceptación de invitación                    | Como cuidador invitado, deseo aceptar una invitación para vincularme al perfil del niño.                               | 3             |
| 13       | US18           | Visualización de red de cuidado             | Como padre o tutor, deseo consultar los integrantes de la red para conocer sus permisos de acceso.                     | 3             |
| 14       | US25           | Revocación de accesos                       | Como padre o tutor, deseo revocar el acceso de un integrante para proteger la información del niño.                    | 5             |
| 15       | US17           | Registro de observación                     | Como cuidador, deseo registrar observaciones del niño para facilitar su seguimiento.                                   | 5             |
| 16       | US35           | Filtro de observaciones                     | Como profesional, deseo filtrar el historial de observaciones para consultar eventos relevantes.                       | 3             |
| 17       | US34           | Comentarios del psicólogo                   | Como psicólogo, deseo comentar observaciones de los cuidadores para ofrecer retroalimentación profesional.             | 5             |
| 18       | US32           | Categorización de crisis                    | Como cuidador, deseo clasificar la intensidad de una crisis registrada para facilitar su análisis.                     | 3             |
| 19       | US10           | Edición del perfil del niño                 | Como padre o tutor, deseo actualizar la información del perfil del niño para mantener sus datos vigentes.              | 5             |
| 20       | US26           | Visualización de pacientes                  | Como psicólogo, deseo consultar los pacientes vinculados a mi cuenta para realizar su seguimiento autorizado.          | 3             |
| 21       | US11           | Búsqueda de guías prácticas                 | Como cuidador autorizado, deseo buscar guías por término o categoría para encontrar orientaciones pertinentes.         | 3             |
| 22       | US15           | Creación de rutina                          | Como padre o profesional autorizado, deseo crear una rutina personalizada para organizar el día del niño.              | 5             |
| 23       | US13           | Visualización de rutina                     | Como cuidador, deseo visualizar la rutina diaria y sus apoyos visuales para anticipar las actividades.                 | 5             |
| 24       | US08           | Panel principal                             | Como cuidador autorizado, deseo consultar el resumen de rutinas del niño para identificar tareas pendientes.           | 5             |
| 25       | US14           | Marcado de actividad completada             | Como cuidador, deseo marcar las actividades realizadas para mantener el avance de la rutina.                           | 3             |
| 26       | US16           | Temporizador de transición                  | Como cuidador, deseo utilizar un temporizador de transición para anticipar cambios de actividad.                       | 3             |
| 27       | US27           | Subida de apoyos visuales                   | Como padre o profesional, deseo incorporar imágenes o pictogramas para personalizar las actividades.                   | 5             |
| 28       | US33           | Adjuntar evidencia visual                   | Como cuidador, deseo adjuntar evidencia visual a una observación para aportar contexto a su seguimiento.               | 5             |
| 29       | US36           | Exportación de reporte                      | Como psicólogo, deseo exportar el historial de observaciones para apoyar el seguimiento profesional.                   | 5             |
| 30       | US03           | Preguntas frecuentes                        | Como visitante, deseo consultar respuestas a preguntas frecuentes para resolver dudas sobre el servicio.               | 2             |
| 31       | US05           | Formulario de registro                      | Como usuario no registrado, deseo crear una cuenta con un rol válido para acceder a Kinemo.                            | 5             |
| 32       | US06           | Validación de registro                      | Como usuario no registrado, deseo recibir validación de mis datos para corregir información incorrecta.                | 3             |
| 33       | US07           | Inicio de sesión                            | Como usuario registrado, deseo iniciar sesión con mis credenciales para acceder a mis funciones autorizadas.           | 5             |
| 34       | US22           | Cierre de sesión seguro                     | Como usuario autenticado, deseo cerrar mi sesión para impedir su reutilización no autorizada.                          | 2             |
| 35       | US20           | Recuperación de contraseña                  | Como usuario registrado, deseo restablecer mi contraseña para recuperar el acceso a mi cuenta.                         | 5             |
| 36       | US21           | Edición de perfil de usuario                | Como usuario registrado, deseo actualizar mi información de contacto para mantener mis datos vigentes.                 | 3             |
| 37       | US28           | Duplicación de rutinas                      | Como padre o tutor, deseo duplicar una rutina existente para reutilizar su estructura.                                 | 3             |
| 38       | US29           | Eliminación de rutinas                      | Como padre o tutor, deseo eliminar rutinas que ya no se utilizan para mantener ordenada la planificación.              | 3             |
| 39       | US30           | Marcado de actividad omitida                | Como cuidador, deseo marcar una actividad como omitida para reflejar cambios en la ejecución de la rutina.             | 2             |
| 40       | US31           | Configuración de avisos del temporizador    | Como cuidador, deseo configurar avisos visuales o sonoros del temporizador para adaptarlos a las necesidades del niño. | 3             |
| 41       | US49           | Integración API de notificaciones de crisis | Como Developer, deseo integrar las alertas con un proveedor externo para notificar a cuidadores autorizados.           | 8             |
| 42       | US39           | Endpoint GET Perfil del Niño                | Como Developer, deseo implementar la consulta REST del perfil infantil para exponer datos autorizados.                 | 5             |
| 43       | US40           | Endpoint PUT Actualización Perfil           | Como Developer, deseo implementar la actualización REST del perfil infantil para mantener sus datos vigentes.          | 5             |
| 44       | US46           | Endpoint POST Pautas Clínicas               | Como Developer, deseo implementar el registro REST de pautas clínicas para almacenar recomendaciones profesionales.    | 5             |
| 45       | US47           | Endpoint POST Invitación Red                | Como Developer, deseo implementar invitaciones REST a la red de cuidado para permitir vínculos autorizados.            | 5             |
| 46       | US48           | Endpoint DELETE Integrante Red              | Como Developer, deseo implementar la revocación REST de integrantes para administrar permisos de acceso.               | 5             |
| 47       | US44           | Endpoint POST Observaciones                 | Como Developer, deseo implementar el registro REST de observaciones para conservar información de seguimiento.         | 5             |
| 48       | US45           | Endpoint GET Filtro de Observaciones        | Como Developer, deseo implementar consultas REST filtradas para recuperar observaciones según criterios.               | 5             |
| 49       | US37           | Endpoint POST Registro de Usuario           | Como Developer, deseo implementar el registro REST de cuentas para permitir la creación segura de usuarios.            | 5             |
| 50       | US38           | Endpoint POST Autenticación                 | Como Developer, deseo implementar la autenticación REST para permitir sesiones de usuarios autorizados.                | 8             |
| 51       | US42           | Endpoint POST Crear Rutina                  | Como Developer, deseo implementar la creación REST de rutinas para guardar actividades programadas.                    | 5             |
| 52       | US41           | Endpoint GET Rutinas                        | Como Developer, deseo implementar la consulta REST de rutinas para recuperar las actividades de cada niño.             | 3             |
| 53       | US43           | Endpoint DELETE Eliminar Rutina             | Como Developer, deseo implementar la eliminación REST de rutinas para retirar planificación no vigente.                | 3             |

## Capítulo IV: Product Design

### 4.1 Style Guidelines

En esta sección se establecen los lineamientos visuales y comunicativos que guiarán el diseño de la plataforma, con el objetivo de garantizar una experiencia consistente, accesible y alineada al dominio terapéutico. Las decisiones de diseño se fundamentan en principios de claridad, accesibilidad y confianza, tomando como referencia buenas prácticas de sistemas de diseño como Material Design.

#### 4.1.1 General Style Guidelines

**Branding:**

Kinemo está enfocado, fundamentalmente, en familias, cuidadores y profesionales que acompañan a niños y niñas de 3 a 12 años con condiciones del neurodesarrollo como TEA, TDAH y síndrome de Down. Por esto mismo, la identidad visual del mismo busca transmitir confianza, cercanía, accesibilidad y acompañamiento.

La identidad de Kinemo intenta representar una herramienta de apoyo de la organización de rutinas y continuidad del cuidado del niño, facilitando la comunicación entre padres, familiares, cuidadores y profesionales. En consecuencia el diseño evita elementos gráficos complejos o sobrecargados y prioriza una interfaz clara, intuitiva y de fácil comprensión y lenguaje.

Con ello se busca generar la sensación de seguridad y tranquilidad, considerando que los
usuarios pueden consultar la plataforma en situaciones de la vida cotidiana, en las cuales requieren acceder rápidamente a información sobre rutinas, estrategias de apoyo o pautas personalizadas para el niño.

**Typography:**

Para la escritura de la tipografía se ha optado por una sin serifa debido a su buena legibilidad en formatos digitales, y su facilidad para ser leída por los diferentes perfiles de usuario de Kinemo. La tipografía jerárquica se organiza de la siguiente forma:

* Títulos: tamaño grande, peso bold, para marcar las secciones de contenido principal.
* Subtítulos: tamaño medio, peso semi-bold.
* Texto general: tamaño estándar, peso regular.
* Botones y etiquetas: tamaño medio, matiz visual. Esta estructura se traduce en una lectura fácil, lo cual resulta especialmente importante para los padres de familia, que necesitan asimilar rápidamente la información, así como para usuarios con distintas capacidades cognitivas.

Con esta estructura, se puede presentar la información de forma clara y permitir practicar una lectura rápida, sobre todo si se trata de guías prácticas, rutinas visuales, recomendaciones que puedan llegar a consultar los cuidadores del niño, durante los momentos de atención diaria a él.

**Colors:**

La paleta de colores de Kinemo incluye colores principales, secundarios, de acento y neutros. El objetivo es tener una interfaz clara, accesible y coherente.

* Morado (Color principal): El morado es el que representa mayor empatía, sensibilidad y apoyo. El morado es el color sin lugar a dudas, apropiado para un entorno relacionado con la atención y el desarrollo de personas con necesidades especiales, pues transmite la proximidad y comprensión necesarias.
* Azul (Color secundario): Refuerza la confianza, la seguridad y el profesionalismo. El azul será clave para que los padres de familia se sientan tranquilos y tengan credibilidad de que los servicios que ofrece la plataforma son verdaderos.
* Amarillo (Color de acento): Brinda energía, optimismo y dinamismo. Se utiliza en elementos interactivos o enfatizados (botones o notificaciones) para llamar la atención proporcionando una señal de alerta pero sin saturación visual.
* Colores neutros (blanco y grises): Se utilizan como base para los fondos y las estructuras así que permiten que la interfaz sea limpia, legible y fácil de navegar.

**Spacing:**

Se aplica un sistema de espaciado basado en una cuadrícula modular (8px) para poder conseguir una uniformidad visual en toda la interfaz. El espaciado correcto entre los elementos permite:

* Mejorar la legibilidad.
* Evitar la saturación visual.
* Facilitar la navegación.

| **Token** | **Valor (px)** | **Valor (DXA/rem)** | **Aplicación**                                  |
|-----------|----------------|---------------------|-------------------------------------------------|
| space-1   | 4px            | 0.25rem             | Separación interna mínima (icono + texto)       |
| space-2   | 8px            | 0.5rem              | Padding interno de chips y badges               |
| space-3   | 12px           | 0.75rem             | Padding de campos de texto (input)              |
| space-4   | 16px           | 1rem                | Padding estándar de tarjetas y botones          |
| space-5   | 20px           | 1.25rem             | Separación entre componentes relacionados       |
| space-6   | 24px           | 1.5rem              | Margen entre secciones de formulario            |
| space-8   | 32px           | 2rem                | Separación entre secciones de contenido         |
| space-10  | 40px           | 2.5rem              | Padding de secciones principales (contenedores) |
| space-12  | 48px           | 3rem                | Espaciado entre bloques de página               |
| space-16  | 64px           | 4rem                | Margen vertical entre secciones de página       |
| space-24  | 96px           | 6rem                | Hero sections y márgenes de pantalla completa   |

Dado que la plataforma incluye una multitud de funcionalidades (calendario, sesiones, marketplace, etc.), los espacios en blanco se convierten en un aspecto clave para conseguir una interfaz ordenada y que el usuario pueda entender.

**Dimensiones a adoptar:**

El tono de comunicación:

| Dimensión                | Posición            | Justificación                                                                  |
|--------------------------|---------------------|--------------------------------------------------------------------------------|
| Divertido / Serio        | Balanceado (50/50)  | Se usa humor con moderación; no trivializa situaciones sensibles de los niños. |
| Formal / Casual          | Semi-formal (40/60) | Tono cercano y accesible para padres, sin perder credibilidad profesional.     |
| Respetuoso / Irreverente | Respetuoso (90/10)  | Siempre empático y sensible a las necesidades especiales.                      |
| Entusiasta / Sereno      | Sereno (30/70)      | Transmite tranquilidad y confianza; evita generar ansiedad en los padres.      |

Lenguaje aplicado: Claro, empático y directo.

Se excluye el empleo del léxico técnico complicado, preponderando mensajes fáciles de entender para los padres de familia. A la vez, se mantiene un tono respetuoso por la sensibilidad que esta problemática conlleva (niños con necesidades especiales).

**Accesibilidad:**

Kinemo se adapta a las distintas capacidades visuales, cognitivas y motrices de los usuarios. Además, dado que la plataforma iba a ser usada por familiares, cuidadores y profesionales, se tuvo en cuenta el diseño de una interfaz sencilla, clara y accesible para el acceso a la información sobre las rutinas, guías y recomendaciones del niño.

Las Web Content Accessibility Guidelines (WCAG) sirvieron de base para el diseño, considerando el nivel AA como mínimo objetivo de accesibilidad. Entre los criterios considerados, cabe destacar:
* Contraste de color: ratio mínimo 4.5:1 para texto normal y 3:1 para texto grande. Todos los colores de la paleta han sido verificados.
* Tamaños táctiles: todos los elementos interactivos tienen un área mínima de 44×44px (WCAG 2.5.5).
* Navegación por teclado: todos los flujos críticos son completamente navegables sin ratón.
* Etiquetas ARIA: todos los componentes interactivos incluyen atributos aria-label, aria-describedby o roles semánticos correctos.
* Texto alternativo: todas las imágenes informativas incluyen atributo alt descriptivo.
* Indicador de foco visible: se muestra un outline claro (#5B2D8E, 3px) al navegar con teclado.
* Compatibilidad multiplataforma: web (Chrome, Firefox, Safari, Edge), iOS y Android.
* Modo de alto contraste: se respetan las preferencias del sistema operativo (prefers-contrast: more).
* Reducción de movimiento: las animaciones se desactivan si el usuario tiene activado prefers-reduced-motion.

#### 4.1.2 Web Style Guidelines

En esta sección se explican e ilustran las decisiones sobre los estándares visuales y de interacción para las interfaces web responsivas de la plataforma. Se definen los componentes, patrones de interacción y especificaciones técnicas para el desarrollo front-end web.

**Breakpoints y Diseño Responsivo:**

La interfaz web adopta un enfoque mobile-first, escalando progresivamente hacia pantallas más grandes. Se definen los siguientes breakpoints:

* xs — < 480px: Móviles pequeños (diseño base).
* sm — 480px – 767px: Móviles grandes y phablets.
* md — 768px – 1023px: Tablets en orientación vertical.
* lg — 1024px – 1279px: Tablets en horizontal y laptops pequeñas.
* xl — 1280px – 1535px: Desktops estándar.
* 2xl — ≥ 1536px: Pantallas grandes y monitores 4K.

**Componentes Base:**

Los componentes de la interfaz web siguen el sistema de componentes de Material Design 3, adaptados a la identidad visual de la plataforma. A continuación se documentan los principales:

Botones:
* Primario (Filled): Fondo #F5A623 texto blanco, border-radius 8px, padding 12px 24px. Hover: #7B4DB0. Active: #4A2070.
* Acento (Filled Tonal): Fondo #F5A623, texto #111827, border-radius 8px. Para CTAs de alta visibilidad.
* Ghost / Text: Sin borde ni fondo. Texto #5B2D8E. Para acciones de baja prioridad.
* Destructivo: Fondo #C62828, texto blanco. Solo para acciones irreversibles (eliminar, cancelar sesión). Todos los botones incluyen: estado disabled (opacidad 38%), indicador de foco visible, estado loading con spinner, y mínimo 44px de altura para accesibilidad táctil.

Inputs y Formularios:
* Campo de texto: border 1px #5B2D8E, border-radius 6px, padding 12px 16px. Focus: border 2px #5B2D8E + box-shadow 0 0 0 3px #EDE5F7.
* Estado de error: border 2px #C62828, mensaje de error en #C62828 debajo del campo.
* Estado de éxito: border 2px #2E7D32 + icono de check en el campo.
* Labels: siempre visibles (no dependen del placeholder). Texto #343A40, Body Medium.
* Helper text: texto secundario debajo del campo, Color #6C757D, Body Small.

Tarjetas (Cards):
* Fondo: #FFFFFF, border-radius 12px, box-shadow 0 2px 8px rgba(0,0,0,0.08).
* Borde opcional: 1px #DEE2E6 para tarjetas en fondos de mismo color.
* Padding interno: 24px (space-6).
* Hover interactivo: box-shadow 0 4px 16px rgba(91,45,142,0.12), transform translateY(-2px), transición 200ms ease.

Navegación:
* Top App Bar (desktop): altura 64px, fondo #FFFFFF, sombra sutil. Logo a la izquierda, navegación principal centrada, acciones de usuario a la derecha.
* Sidebar (dashboard): ancho 260px colapsado a 72px en tablet. Fondo #F8F9FA, íconos + labels. Ítem activo: fondo #EDE5F7, texto #5B2D8E, borde izquierdo 3px #5B2D8E.
* Bottom Navigation (mobile): 4–5 destinos, íconos + labels cortos, ítem activo en #5B2D8E.
* Breadcrumbs: separador /, texto #111827, ítem activo #343A40, Body Medium.

Iconografía:
* Biblioteca base: Material Symbols (Google) en variante Rounded.
* Tamaños: 20px (inline/label), 24px (estándar), 32px (destacado), 48px (hero/vacío).
* Color por defecto: hereda del contexto. En superficies claras: #343A40. En superficies de color: #FFFFFF.
* Íconos de estado: siempre acompañados de texto (no dependen del ícono solo para transmitir información).

### 4.2 Information Architecture

#### 4.2.1 Organization Systems

La landing organiza el contenido por necesidad y público. Primero presenta guías, rutinas y alertas. Después explica el recorrido de seguimiento, distingue a familias, cuidadores y psicólogos, y presenta los planes y las preguntas frecuentes.

#### 4.2.2 Labeling Systems

«Para quién» permite identificar el segmento de usuario, «Cómo funciona» explica el proceso y «Probar Kinemo» abre la aplicación. En el recorrido de una crisis, los verbos «avisa», «registra» y «consulta» indican qué acción corresponde en cada paso.

#### 4.2.3 SEO Tags and Meta Tags

La página declara español como idioma inicial, el título «Kinemo · Coordina el cuidado y el seguimiento» y una descripción centrada en registrar episodios y consultar qué ayudó. También incluye autor, palabras clave, codificación UTF-8 y viewport adaptable. [HTML de la landing](https://github.com/Open-SourceHelper/Landing-Page/blob/main/index.html).

#### 4.2.4 Searching Systems

En la landing, las personas localizan información mediante los enlaces de sección y las preguntas frecuentes. En la API, el historial se consulta por identificador del niño y admite paginación mediante `page` y `size`. [Contrato del historial](https://github.com/Open-SourceHelper/Backend-Application#rutas-principales).

#### 4.2.5 Navigation Systems

El menú principal enlaza con solución, público, funcionamiento y preguntas frecuentes dentro de la página. En móvil existe un botón para abrir el menú. El acceso «Probar Kinemo» dirige al inicio de sesión con el historial de observaciones como destino de retorno.

### 4.3 Landing Page UI Design

#### 4.3.1 Landing Page Wireframe

Esquema de la landing reconstruido a partir del HTML implementado.

| Zona | Contenido y acción |
|---|---|
| Cabecera | Marca, menú, idioma y acceso a la demo |
| Portada | Propuesta para la red de cuidado y llamada a la acción |
| Cuerpo | Solución, pasos de seguimiento, públicos, planes y dudas frecuentes |
| Cierre | Acceso a Kinemo y enlaces del pie |

#### 4.3.2 Landing Page Mock-up

Referencia visual de la versión implementada. El historial de ejemplo ilustra cómo se presenta el seguimiento en la landing.

![Vista del historial utilizada en la landing](https://raw.githubusercontent.com/Open-SourceHelper/Landing-Page/06d049f995bdbab3de294a570cab5a6d92e0ce14/historial-kinemo.png)

### 4.4 Web Applications UX/UI Design

#### 4.4.1 Web Applications Wireframes

Esquema funcional del recorrido de observaciones descrito en el Sprint 2.

| Vista | Información principal | Acción |
|---|---|---|
| Historial | Observaciones del niño e intensidad | Filtrar o iniciar un registro |
| Registro | Datos de la observación e intensidad de la crisis | Guardar la observación |
| Seguimiento | Observación y comentarios asociados | Consultar el detalle o incorporar un comentario según el rol |

#### 4.4.2. Web Applications Wireflow Diagrams

El Wireflow Diagram representa la relación entre las principales interfaces de Kinemo y las acciones que permiten pasar de una pantalla a otra. El flujo comienza con los procesos de autenticación y registro y, una vez iniciada la sesión, conduce al Panel principal.

Desde el Dashboard, el usuario puede acceder a las funcionalidades correspondientes a su rol, como Perfil del niño, Guías prácticas, Rutinas, Observaciones y Red de cuidado. En el caso del psicólogo, se habilita adicionalmente el acceso a Pacientes y a la creación de pautas clínicas. El flujo permite visualizar de manera conjunta la interfaz y la navegación esperada dentro del sistema.

#### 4.4.3 Web Applications Mock-ups

El recurso visual del historial en [4.3.2](#432-landing-page-mock-up) permite revisar la presentación de episodios con datos ficticios.

#### 4.4.4 Web Applications User Flow Diagrams

```mermaid
flowchart TD
A["Abrir Kinemo"] --> B["Ingresar al historial"]
B --> C{"Objetivo"}
C -->|Consultar| D["Localizar un episodio"]
C -->|Registrar| E["Completar la observación"]
E --> F["Guardar y consultar el historial"]
```

### 4.5 Web Applications Prototyping

La aplicación se abre desde la [landing de Kinemo](https://open-sourcehelper.github.io/Landing-Page/). La versión actual utiliza registro e inicio de sesión IAM; las cuentas nuevas no reciben pacientes de ejemplo. Para validar, la familia registra un perfil ficticio e invita o autoriza las cuentas que participarán. El recorrido técnico está documentado en [las evidencias actuales](evidence/current-release.md); las entrevistas se registran por separado en 5.3.2.

### 4.6 Domain-Driven Software Architecture

#### 4.6.1 Design-Level EventStorming

El siguiente modelo deriva de las operaciones del contrato REST. Los eventos describen resultados del dominio.

| Actor | Comando | Resultado de dominio | Regla |
|---|---|---|---|
| Miembro autorizado | Registrar episodio | Episodio registrado | Al vincular una alerta, debe estar cerrada y corresponder al mismo niño |
| Psicólogo asignado | Comentar episodio | Comentario incorporado | Se comprueba la asignación vigente |
| Psicólogo asignado | Revisar episodio | Primera revisión registrada | La revisión corresponde al episodio seleccionado |

#### 4.6.2 Software Architecture Context Diagram

El diagrama de contexto muestra cómo la familia, el cuidador autorizado y el psicólogo asignado se relacionan con Kinemo. Cada rol participa en la organización del cuidado y el seguimiento del niño. La plataforma reúne perfiles, alertas, rutinas y observaciones en un mismo sistema.

![Diagrama general de contexto de Kinemo](NeuroSync/assets/img/4_6-architecture/01-context.png)

#### 4.6.3 Software Architecture Container Diagrams

El diagrama de contenedores presenta la landing, la aplicación Angular, la API Spring Boot y la base PostgreSQL. El frontend se comunica con el backend mediante servicios REST protegidos con JWT. La API aplica las reglas de negocio y persiste los datos; en el entorno local se utiliza H2.

![Diagrama general de contenedores de Kinemo](NeuroSync/assets/img/4_6-architecture/02-containers.png)

#### 4.6.4 Software Architecture Component Diagrams

El diagrama de componentes muestra los cinco bounded contexts del backend: identidad y acceso, perfiles y red de cuidado, alertas, orientaciones y rutinas, e historial. Sus responsabilidades se integran mediante la API REST y los mecanismos de seguridad. Cada contexto conserva sus repositorios y comparte la infraestructura de persistencia.

![Diagrama general de componentes de Kinemo](NeuroSync/assets/img/4_6-architecture/03-components.png)

### 4.7 Software Object-Oriented Design

#### 4.7.1. Class Diagrams

Los diagramas de clases UML de Kinemo se organizan en cinco bounded contexts. Representan el diseño objetivo; su presencia no acredita implementación. La evidencia y el alcance efectivo se separan en [la verificación de entrega](evidence/current-release.md). Se elaboraron en PlantUML tomando como referencia los Database Diagrams y las historias de usuario. Cada diagrama presenta las clases del dominio, sus atributos y métodos, las interfaces, las enumeraciones y las relaciones correspondientes.

La visibilidad se indica con `-` para private, `+` para public y `#` para protected. Las asociaciones y composiciones incluyen nombre, dirección y multiplicidad. Los identificadores que apuntan a otros bounded contexts se conservan como referencias para respetar los límites de cada dominio. Los métodos e interfaces representan el diseño de responsabilidades y contratos, además de la estructura persistente de las tablas.

##### BC01 — Identity & Access Management

![Class Diagram BC01](NeuroSync/assets/img/4_7_1-class-diagrams/BC01.png)

El agregado `User` concentra la identidad y protege sus credenciales mediante `passwordHash`. Su perfil se representa mediante composición opcional 1 a 0..1: la restricción UNIQUE limita el máximo, pero no obliga a crear un perfil durante el alta. Las recuperaciones y sesiones pertenecen exactamente a un usuario, que puede registrar cero o muchas de ellas.

`PasswordRecovery` controla uso único y expiración; `UserSession` conserva la apertura y el cierre mediante `isActive`. `IdentityAccessService` realiza el contrato `IIdentityAccessService` y depende de interfaces de persistencia, hashing, tokens y mensajería. Así, el dominio no queda acoplado a una biblioteca criptográfica o un proveedor de correo concreto.

##### BC02 — Child Profile & Care Network Management

![Class Diagram BC02](NeuroSync/assets/img/4_7_1-class-diagrams/BC02.png)

`Child` representa al niño y compone un perfil clínico opcional. La relación con `CareNetwork` es 1 a 0..1, porque child_id es único en la red. `CareNetwork` se modela como otro agregado que contiene invitaciones y miembros, ambos con multiplicidad 0..*. Cada autorización identifica exactamente un niño y un miembro; cada uno puede acumular cero o muchas autorizaciones.

`PermissionSet` expresa como objeto de valor los permisos almacenados en la columna TEXT. Se separan la pertenencia a la red y la autorización efectiva sobre el niño. La aceptación comprueba el correo del invitado; la revocación de un miembro invalida sus autorizaciones. Las referencias parentId y caregiverId apuntan a BC01 mediante identificadores, y `IIdentityLookup` representa su consulta externa.

##### BC03 — Crisis Alert Management

![Class Diagram BC03](NeuroSync/assets/img/4_7_1-class-diagrams/BC03.png)

`CrisisAlert` es la raíz del agregado operativo de alertas. Compone cero o muchas notificaciones y transiciones de estado; cada componente pertenece a una sola alerta. `AlertStatusTransition` registra estado anterior, estado nuevo, actor y fecha, manteniendo la trazabilidad de la atención y del cierre.

**Estado actual:** se consulta la autorización de BC02 y se guardan avisos internos `IN_APP/QUEUED`.

`ICareAccessGateway` permite consultar en BC02 quién puede activar, atender o recibir una alerta. `INotificationGateway` devuelve un `ProviderResult` que distingue aceptación y fallo. El estado ACCEPTED representa únicamente aceptación por el proveedor: no equivale a entrega al dispositivo o a lectura por el destinatario. Las notificaciones pueden ser cero si no hay destinatarios o el procesamiento aún no empezó.

##### BC04 — Clinical Guidance & Routine Management

![Class Diagram BC04](NeuroSync/assets/img/4_7_1-class-diagrams/BC04.png)

`Routine` compone sus actividades y cada `RoutineActivity` compone sus apoyos visuales. Se conserva 0..* en la estructura para admitir borradores; la regla para activar exige al menos una actividad, órdenes únicos y duraciones positivas. La asociación reflexiva permite que una copia tenga cero o una rutina original, mientras una original puede generar muchas copias. Duplicar conserva trazabilidad, asigna identidades nuevas y reinicia las actividades pendientes.

`PatientAssignment` vincula al profesional y al niño, y habilita cero o muchas `ClinicalGuideline`. Cada pauta identifica una asignación; los identificadores redundantes de niño y profesional deben coincidir con ella. Activar una pauta exige asignación vigente. `PracticalGuide` permanece independiente porque el diagrama de base de datos no establece una relación entre guías generales y pautas individuales. Los servicios de rutinas y orientación clínica utilizan puertos de repositorio y acceso, sin compartir entidades de otros contextos.

##### BC05 — Observation & Crisis History Management

![Class Diagram BC05](NeuroSync/assets/img/4_7_1-class-diagrams/BC05.png)

**Estado actual:** el servidor conserva episodios, comentarios, revisión e imágenes privadas de evidencia (US33). El psicólogo asignado puede exportar el historial filtrado a PDF (US36). Los filtros se aplican antes de paginar (US35/US45).

`Observation` concentra el registro histórico y compone cero o muchas evidencias y comentarios profesionales; cada evidencia y comentario pertenece a una sola observación. La referencia opcional crisisAlertId vincula con BC03 sin obligar a que todo episodio histórico haya generado una alerta operativa.

`EventType` y `CrisisSeverity` diferencian observaciones generales y crisis clasificadas. `ObservationFilter` concentra el intervalo, tipo e intensidad de una consulta. `ObservationHistoryService` verifica autorizaciones mediante BC02/BC04 y, si existe vínculo de alerta, comprueba que corresponda al mismo niño. La exportación utiliza el mismo filtro y los mismos registros autorizados de la consulta mediante `IReportExporter`.

### 4.8 Database Design

#### 4.8.1 Database Diagrams

### BC01 — Identity & Access Management

Este diagrama de base de datos aborda los flujos de la siguiente manera:

- **Users:** Almacena las credenciales de acceso de los usuarios, el correo electrónico único, la contraseña cifrada mediante hash y el estado de validación de la cuenta.
- **User_profiles:** Gestiona los datos personales del usuario, manteniendo una relación de uno a uno con `users` para separar la información personal de las credenciales.
- **Password_recoveries:** Soporta el proceso de recuperación de contraseñas mediante tokens, controlando su estado y fecha de expiración.
- **User_sessions:** Registra las sesiones de los usuarios, incluyendo los momentos de inicio y cierre, permitiendo controlar las sesiones activas.

![Database Diagram BC01](NeuroSync/assets/img/4_8_1-database-diagrams/BC01.png)

### BC02 — Child Profile & Care Network Management

Este Bounded Context fusiona las responsabilidades de **Child Profile Management** y **Care Network Management**.

- **Children:** Gestiona la información principal del niño, incluyendo sus datos personales y la referencia al padre o tutor responsable.
- **Clinical_profiles:** Almacena las características clínicas y conductuales del niño, como necesidades especiales, detonantes y reguladores.
- **Care_networks:** Representa la red de cuidado asociada al niño, permitiendo identificar a las personas que participan en su acompañamiento.
- **Care_network_invitations:** Administra las invitaciones enviadas a nuevos integrantes de la red, incluyendo el estado, token de validación y fecha de expiración.
- **Care_network_members:** Registra los cuidadores incorporados a cada red de cuidado, sus roles, permisos y estado de participación.
- **Caregiver_authorizations:** Controla las autorizaciones otorgadas a los integrantes para consultar información del niño, permitiendo activar o revocar sus accesos.

![Database Diagram BC02](NeuroSync/assets/img/4_8_1-database-diagrams/BC02.png)

### BC03 — Crisis Alert Management

Este Bounded Context está dedicado exclusivamente a la activación, notificación y seguimiento operativo de alertas de crisis. La administración de la red de cuidado corresponde al BC02.

- **Crisis_alerts:** Registra las alertas activadas por cuidadores autorizados, asociándolas con el niño, el usuario que realizó la activación, su estado y fecha de creación. Permite representar los estados de alerta activa, en atención y finalizada.
- **Alert_notifications:** Gestiona las notificaciones generadas a partir de una alerta. Registra el destinatario autorizado, canal, estado del envío y respuesta del proveedor de notificaciones.
- **Alert_status_transitions:** Almacena los cambios de estado realizados sobre una alerta, identificando el estado anterior, el nuevo estado, el usuario responsable y la fecha de modificación.

![Database Diagram BC03](NeuroSync/assets/img/4_8_1-database-diagrams/BC03.png)

### BC04 — Clinical Guidance & Routine Management

Este Bounded Context fusiona las capacidades de **Routine & Activity Management** y **Clinical Guidance Management**, permitiendo administrar las rutinas del niño y las orientaciones proporcionadas por profesionales autorizados.

- **Routines:** Centraliza la creación, eliminación, duplicación y visualización de las rutinas asociadas al niño. Incluye `original_routine_id` para conservar la trazabilidad de las rutinas duplicadas.
- **Routine_activities:** Administra las actividades que conforman una rutina, gestionando su orden, duración, estado y configuración de alertas y temporizadores de transición.
- **Visual_supports:** Gestiona los apoyos visuales y pictogramas asociados a las actividades, almacenando sus URL y formatos.
- **Patient_assignments:** Registra la vinculación profesional entre un psicólogo y un niño. Permite verificar que exista una asignación activa antes de registrar o modificar pautas clínicas.
- **Clinical_guidelines:** Almacena las indicaciones y recomendaciones clínicas redactadas por los profesionales autorizados, permitiendo su creación, consulta y actualización.
- **Practical_guides:** Administra un repositorio de guías prácticas organizadas por categorías, ofreciendo estrategias de acompañamiento que los cuidadores pueden consultar.

![Database Diagram BC04](NeuroSync/assets/img/4_8_1-database-diagrams/BC04.png)

### BC05 — Observation & Crisis History Management

Este Bounded Context se encarga del registro, consulta y seguimiento histórico de observaciones e incidentes de crisis relacionados con el niño.

- **Observations:** Registra las observaciones realizadas por cuidadores autorizados. Contiene la referencia al niño, autor, descripción, fecha y tipo de evento. Permite clasificar las crisis según su intensidad: leve, moderada o severa.
- **Observation_evidences:** Gestiona los archivos adjuntos utilizados como evidencia de una observación, como fotografías u otros apoyos visuales.
- **Psychologist_comments:** Permite a psicólogos autorizados registrar comentarios y retroalimentación sobre las observaciones, facilitando el seguimiento del niño.

![Database Diagram BC05](NeuroSync/assets/img/4_8_1-database-diagrams/BC05.png)

## Capítulo V: Product Implementation, Validation & Deployment

Las figuras del Sprint 1 y las capturas de Firebase se conservan en el [informe compartido](https://docs.google.com/document/d/1qst6_CSdXPCVaFQmo39zyPHU77tthbANZJvN1qQV5Ag/edit).
### 5.1. Software Configuration Management

En esta sección se describen las herramientas, convenciones y procedimientos utilizados por el equipo de NeuroSync para gestionar el desarrollo e implementación de Kinemo. Se documentan los entornos de trabajo empleados para diseño, desarrollo, control de versiones, documentación y despliegue, buscando mantener una forma de trabajo uniforme entre todos los integrantes del equipo.

Asimismo, se establecen las convenciones para la gestión del código fuente, los estándares de desarrollo y la configuración prevista para el despliegue de los diferentes productos que conforman la solución: Landing Page, Web Application y RESTful Web Services.

#### 5.1.1. Software Development Environment Configuration

Project Management

Para la gestión y organización de las actividades del proyecto se emplea GitHub como plataforma principal de colaboración. Mediante los repositorios de la organización del equipo se realiza el seguimiento de los cambios efectuados en los productos de software y se mantiene la trazabilidad de las contribuciones realizadas por cada integrante durante los sprints.

Adicionalmente, las tareas del Sprint son organizadas mediante un tablero de trabajo que permite identificar las actividades pendientes, en progreso y completadas.

Software Development

Para el desarrollo de la Landing Page de Kinemo se utilizan HTML5, CSS3 y JavaScript, tecnologías adecuadas para implementar un sitio web estático, responsive y accesible.

La Web Application es una Single-Page Application desarrollada con Angular y TypeScript, integrada con servicios REST implementados en Spring Boot y Java.

Software Documentation

La documentación de los servicios REST utiliza OpenAPI/Swagger y permite consultar el contrato y probar las operaciones según los permisos de la cuenta.

Para los diagramas de arquitectura se utilizan herramientas como Structurizr y Miro, mientras que los diagramas de flujo y determinados artefactos visuales se desarrollan mediante Lucidchart.

Software Deployment

Para el despliegue inicial de la Landing Page se utilizará GitHub Pages, debido a que permite publicar directamente sitios web estáticos almacenados en repositorios GitHub.

La Web Application y los servicios REST se despliegan en Render; la API utiliza PostgreSQL y la landing se publica en GitHub Pages.

Version Control

Para el almacenamiento y control de versiones del código fuente se utiliza Git, gestionado mediante GitHub, dentro de la organización del equipo:

Organización GitHub:

[https://github.com/orgs/Open-SourceHelper/repositories](https://github.com/orgs/Open-SourceHelper/repositories)

El equipo utilizará un flujo de trabajo basado en ramas para separar el código estable de las funcionalidades que se encuentren en desarrollo. Asimismo, los mensajes de commit seguirán el estándar Conventional Commits, buscando mantener una trazabilidad clara sobre la naturaleza de cada modificación.

#### 5.1.2. Source Code Management

El equipo NeuroSync utiliza GitHub como plataforma principal para el control de versiones y colaboración durante el desarrollo de Kinemo. Los distintos productos que conforman la solución se administran mediante repositorios pertenecientes a la organización:

GitHub Organization:

[https://github.com/orgs/Open-SourceHelper/repositories](https://github.com/orgs/Open-SourceHelper/repositories)

| Producto                 | Repositorio                                                                       |
|--------------------------|-----------------------------------------------------------------------------------|
| Startup / Project Report | [Report](https://github.com/Open-SourceHelper/Report)                             |
| Landing Page             | [Landing-Page](https://github.com/Open-SourceHelper/Landing-Page)                 |
| Frontend Web Application | [Frontend-Application](https://github.com/Open-SourceHelper/Frontend-Application) |
| RESTful Web Services     | [Backend-Application](https://github.com/Open-SourceHelper/Backend-Application)   |

Para la gestión del código fuente se adopta un flujo de trabajo basado en GitFlow, separando las diferentes etapas de desarrollo mediante ramas específicas:

main: rama estable destinada al código preparado para producción y despliegue.

develop: rama de integración en la cual se consolidan las funcionalidades terminadas antes de incorporarlas a producción.

feature/: ramas utilizadas para desarrollar funcionalidades específicas relacionadas con User Stories o tareas del Sprint.

Las ramas feature parten de develop y, una vez completado el trabajo, se integran nuevamente mediante Pull Requests.

Conventional Commits

Los mensajes de commit seguirán el estándar Conventional Commits utilizando principalmente los siguientes prefijos:

| Prefijo   | Uso                                         |
|-----------|---------------------------------------------|
| feat:     | Nueva funcionalidad                         |
| fix:      | Corrección de error                         |
| docs:     | Cambios de documentación                    |
| style:    | Cambios visuales o de formato               |
| refactor: | Reestructuración sin cambiar comportamiento |
| test:     | Pruebas                                     |
| chore:    | Configuración y mantenimiento               |

La captura evidencia la estructura de ramas utilizada durante el desarrollo, permitiendo distinguir el código estable y las ramas empleadas por los integrantes para implementar las funcionalidades asignadas.

#### 5.1.3. Source Code Style Guide & Conventions

Esta sección establece los estándares de codificación que serán utilizados durante el desarrollo de Kinemo con el objetivo de mantener consistencia, legibilidad y mantenibilidad en todo el proyecto. Las convenciones se aplicarán de acuerdo con las tecnologías empleadas en la Landing Page, Web Application y RESTful Web Services.

Principios generales

Todo el código y los identificadores se escribirán en inglés.

Se utilizarán nombres descriptivos.

Se evitará duplicar código.

Cada función y componente deberá mantener una responsabilidad claramente definida.

Se mantendrá una estructura uniforme entre archivos del mismo tipo.

La indentación será consistente en todo el proyecto.

Nomenclatura

| Elemento     | Convención       | Ejemplo                    |
|--------------|------------------|----------------------------|
| Variables    | camelCase        | childProfile               |
| Funciones    | camelCase        | getDailyRoutine()          |
| Clases       | PascalCase       | ChildProfile               |
| Interfaces   | PascalCase       | CareNetwork                |
| Constantes   | UPPER_SNAKE_CASE | API_URL                    |
| Archivos web | kebab-case       | child-profile.component.ts |
| Clases CSS   | kebab-case       | routine-card               |

HTML

Se utilizarán etiquetas semánticas de HTML5 como header, nav, main, section, article y footer. Las etiquetas se escribirán en minúsculas y se utilizará una indentación uniforme.

CSS

Las clases CSS utilizarán nombres descriptivos escritos en kebab-case. Se priorizará la reutilización de estilos y el uso de variables CSS para elementos recurrentes como colores, tipografías y espaciados.

JavaScript

Se utilizarán const y let, evitando var. Las funciones deberán mantener una responsabilidad concreta y utilizar nombres descriptivos relacionados con la acción realizada.

TypeScript / Angular

TypeScript utilizará tipado explícito siempre que sea posible, evitando el uso innecesario de any. En Angular se utilizarán componentes reutilizables, servicios para la lógica compartida y separación de responsabilidades por funcionalidades.

Java / Spring Boot

Para el backend, las clases utilizarán PascalCase y los métodos camelCase. La solución seguirá una estructura organizada en Controller, Application/Service, Domain y Repository, coherente con los Bounded Contexts definidos para Kinemo.

#### 5.1.4. Software Deployment Configuration

Esta sección describe la configuración utilizada para publicar los productos digitales de Kinemo. Para el primer Sprint, el despliegue se concentra en la Landing Page, desarrollada mediante HTML5, CSS3 y JavaScript.

Landing Page

| Elemento        | Tecnología    |
|-----------------|---------------|
| Estructura      | HTML5         |
| Estilos         | CSS3          |
| Interactividad  | JavaScript    |
| Version Control | Git / GitHub  |
| Hosting         | GitHub Pages  |

**Configuración de la versión actual.** La landing de HTML, CSS y JavaScript se publica mediante GitHub Pages desde la rama main y la raíz del repositorio. URL: https://open-sourcehelper.github.io/Landing-Page/. La landing enlaza a la demo Angular en https://frontend-application-1.onrender.com. El despliegue previo de Firebase se conserva como evidencia histórica del Sprint 2. El backend Spring Boot usa Java 21 y Maven; su perfil local usa H2 en memoria y expone OpenAPI en /v3/api-docs y Swagger UI en /swagger-ui/index.html. El README indica que los perfiles dev y prod requieren configuración de base de datos. La URL de la demo Angular no acredita un despliegue público del backend integrado.

### 5.2. Landing Page, Services & Applications Implementation

En esta sección se documenta el proceso de implementación de los productos digitales que conforman Kinemo. Para el primer avance del proyecto se registra el trabajo correspondiente al Sprint 1, concentrado principalmente en la implementación y despliegue de la Landing Page y en el establecimiento de las bases necesarias para el desarrollo de los productos posteriores.

#### 5.2.1 Sprint 1 (AV1)

El Sprint 1 constituye la primera iteración de implementación de Kinemo. Durante este periodo, el equipo transforma los primeros requerimientos y diseños del producto en una versión funcional de la Landing Page.

El alcance prioriza las funcionalidades públicas necesarias para comunicar la propuesta de valor de NeuroSync, explicar los beneficios de Kinemo a sus diferentes segmentos de usuario, presentar los planes disponibles y facilitar la transición desde la página pública hacia la futura Web Application.

##### 5.2.1.1. Sprint Planning 1

| Campo       | Información                                                                                         |
|-------------|-----------------------------------------------------------------------------------------------------|
| Sprint #    | Sprint 1                                                                                            |
| upDate      | [fecha real de su reunión]                                                                          |
| Time        | [hora]                                                                                              |
| Location    | Reunión virtual                                                                                     |
| Prepared By | [integrante responsable]                                                                            |
| Attendees   | Felipe Huamanchumo, Gabriel Vilchez, Fabricio Flores, Matthew Shinko Okuhama Diaz, Cristian Trigoso |

Sprint 0 Review Summary

Al tratarse del primer Sprint del proyecto, no existe una iteración de implementación anterior que deba ser revisada. El equipo parte de los requerimientos, User Stories, Product Backlog y artefactos de diseño desarrollados durante las etapas iniciales de análisis y diseño del producto.

Sprint 0 Retrospective Summary

Al no existir un Sprint anterior, no corresponde realizar una retrospectiva formal. Sin embargo, el equipo llevó a cabo coordinaciones iniciales para definir herramientas de colaboración, distribución de responsabilidades, organización del código fuente y criterios de desarrollo.

Sprint Goal

Implementar y desplegar la primera versión funcional y responsive de la Landing Page de Kinemo, permitiendo comunicar la propuesta de valor, los beneficios para cada segmento objetivo, las preguntas frecuentes, los planes de suscripción y el acceso hacia la Web Application.

| Campo               | Valor           |
|---------------------|-----------------|
| Sprint 1 Velocity   | 13 Story Points |
| Sum of Story Points | 13 Story Points |

##### 5.2.1.2. Aspect Leaders and Collaborators

En esta sección se presenta la matriz de liderazgo y colaboración correspondiente al Sprint 1. Su propósito es identificar a los integrantes responsables de liderar cada aspecto del desarrollo y a aquellos que participaron como colaboradores.

Para este Sprint se consideran tres aspectos principales: Landing Page, UX/UI & Responsive Design y Git

| Team Member                          | GitHub Username  | Landing Page  | UX/UI & Responsive  | GitHub & Deployment  |
|--------------------------------------|------------------|---------------|---------------------|----------------------|
| Huamanchumo Chicchon, Felipe Marcelo | Ferdwar          | L/C           | L/C                 | L/C                  |
| Vilchez Vite, Gabriel Alejandro      | GZ-99            | L/C           | L/C                 | L/C                  |
| Flores Chavez, Fabricio              | Elmiau2341       | L/C           | L/C                 | L/C                  |
| Shinko Okuhama Diaz, Matthew         | okudiaz124       | L/C           | L/C                 | L/C                  |
| Trigoso Garrido, Cristian Joseph     | Crzzz30<br>]     | L/C           | L/C                 | L/C                  |

Hub & Deployment.

##### 5.2.1.3. Sprint Backlog 1

El Sprint Backlog 1 reúne las tareas necesarias para implementar las User Stories priorizadas para la primera versión de la Landing Page de Kinemo. El trabajo se concentra en presentar la propuesta de valor, los beneficios según el tipo de usuario, preguntas frecuentes, acceso hacia la aplicación web y los planes disponibles.

US01 – Visualización de propuesta de valor

| Task ID  | Title                | Description                                                   | Estimation  | Assigned To  | Status  |
|----------|----------------------|---------------------------------------------------------------|-------------|--------------|---------|
| T001     | Estructura base HTML | Crear la estructura semántica principal de la Landing Page.   | 3h          | [Asignado]   | Done    |
| T002     | Hero Section         | Implementar el título, descripción y CTA principal de Kinemo. | 3h          | [Asignado]   | Done    |
| T003     | Estilos del Hero     | Aplicar tipografía, colores y distribución responsive.        | 3h          | [Asignado]   | Done    |

US02 – Beneficios por segmento

| Task ID  | Title              | Description                                             | Estimation  | Assigned To  | Status  |
|----------|--------------------|---------------------------------------------------------|-------------|--------------|---------|
| T004     | Cards de segmentos | Crear tarjetas para Padre/Tutor, Cuidador y Psicólogo.  | 4h          | [Asignado]   | Done    |
| T005     | Contenido por rol  | Incorporar los beneficios específicos de cada segmento. | 3h          | [Asignado]   | Done    |
| T006     | Diseño responsive  | Adaptar las tarjetas para móvil, tablet y desktop.      | 3h          | [Asignado]   | Done    |

US03 – Preguntas frecuentes

| Task ID  | Title               | Description                                                            | Estimation  | Assigned To  | Status  |
|----------|---------------------|------------------------------------------------------------------------|-------------|--------------|---------|
| T007     | Estructura FAQ      | Crear el listado de preguntas y respuestas frecuentes.                 | 3h          | [Asignado]   | Done    |
| T008     | Interacción del FAQ | Implementar expansión y colapso de las respuestas mediante JavaScript. | 3h          | [Asignado]   | Done    |

US04 – Redirección a la aplicación web

| Task ID | Title | Description | Estimation | Assigned To | Status |
| --- | --- | --- | --- | --- | --- |
| T009 | CTA de acceso | Implementar botones para acceder o registrarse en Kinemo. | 2h | [Asignado] | Done |
| T010 | Configuración de enlaces | Configurar la redirección hacia la futura Web Application. | 2h | [Asignado] | Done |

US37 – Visualización de planes

| Task ID  | Title                | Description                                                                    | Estimation  | Assigned To  | Status  |
|----------|----------------------|--------------------------------------------------------------------------------|-------------|--------------|---------|
| T011     | Sección de planes    | Implementar las tarjetas correspondientes a los planes Familiar y Profesional. | 4h          | [Asignado]   | Done    |
| T012     | Estilos de planes    | Aplicar la identidad visual de Kinemo a las tarjetas de precios.               | 3h          | [Asignado]   | Done    |
| T013     | Responsive de planes | Adaptar la sección de planes a diferentes tamaños de pantalla.                 | 2h          | [Asignado]   | Done    |

Las historias seleccionadas para este Sprint corresponden a funcionalidades públicas de la Landing Page, incluyendo la propuesta de valor, los beneficios por segmento, FAQ, redirección hacia la aplicación y visualización de planes.

##### 5.2.1.4. Development Evidence for Sprint Review

Durante el Sprint 1, el equipo NeuroSync avanzó en la implementación de la primera versión funcional de la Landing Page de Kinemo, desarrollada mediante HTML5, CSS3 y JavaScript.

Los principales avances estuvieron relacionados con la implementación de la estructura principal de la página, la presentación de la propuesta de valor, los beneficios para los distintos segmentos objetivo, la sección de preguntas frecuentes, los planes de suscripción y la adaptación responsive para diferentes dispositivos.

Para mantener la trazabilidad del desarrollo, los cambios realizados fueron registrados mediante commits dentro del repositorio correspondiente.

| Repository    | Branch   | Commit ID  | Commit Message  | Committed On  |
|---------------|----------|------------|-----------------|---------------|
| [Repositorio] | [Branch] | [SHA]      | [Commit real]   | [Fecha]       |
| [Repositorio] | [Branch] | [SHA]      | [Commit real]   | [Fecha]       |
| [Repositorio] | [Branch] | [SHA]      | [Commit real]   | [Fecha]       |
| [Repositorio] | [Branch] | [SHA]      | [Commit real]   | [Fecha]       |

Aquí se deben colocar los commits reales obtenidos desde GitHub, indicando repositorio, rama, identificador del commit, mensaje y fecha.

##### 5.2.1.5. Execution Evidence for Sprint Review

Las capturas de ejecución del Sprint 1 se conservan en la versión compartida del informe. Véanse las figuras de propuesta de valor, beneficios, preguntas frecuentes, planes y vista móvil bajo el mismo apartado.

Durante el Sprint 1 se implementó la primera versión navegable y responsive de la Landing Page de Kinemo.

La interfaz permite al visitante conocer la propuesta de valor del producto, identificar los beneficios disponibles para padres, cuidadores y psicólogos, comprender el funcionamiento general de la solución, consultar preguntas frecuentes y revisar las alternativas de suscripción disponibles.

La navegación se organiza mediante diferentes secciones dentro de una misma página, permitiendo al usuario desplazarse fácilmente hacia el contenido de interés. Asimismo, la interfaz fue adaptada para mantener una correcta visualización en dispositivos desktop, tablet y móvil.

A continuación se presentan las principales evidencias de ejecución de la Landing Page:

Evidencia 1: Hero Section
 La sección principal presenta la propuesta de valor de Kinemo y una llamada a la acción que permite al visitante conocer cómo funciona la solución.

Evidencia 2: Beneficios de la solución
 Esta sección muestra las principales herramientas que Kinemo ofrece para facilitar la continuidad del cuidado del niño.

Evidencia 3: Segmentos objetivo
 Esta sección presenta los beneficios de Kinemo para padres, familiares, cuidadores y psicólogos.

Evidencia 4: Funcionamiento de Kinemo
 La interfaz explica de forma sencilla cómo los usuarios pueden organizar y compartir información relacionada con el cuidado del niño.

Evidencia 5: Planes de suscripción
 La sección permite visualizar las alternativas de suscripción disponibles para los usuarios de Kinemo.

Evidencia 6: Preguntas frecuentes
 Esta sección permite resolver las dudas principales que puede tener un visitante antes de utilizar la plataforma.

Evidencia 7: Vista responsive móvil
 La Landing Page adapta su distribución y navegación a dispositivos móviles para garantizar una experiencia adecuada en diferentes tamaños de pantalla.

La navegación definida para la Landing Page contempla secciones como la solución, público objetivo, funcionamiento y preguntas frecuentes.

##### 5.2.1.6. Services Documentation Evidence for Sprint Review

Durante el Sprint 1, el alcance de implementación estuvo enfocado principalmente en el desarrollo y despliegue de la primera versión de la Landing Page de Kinemo.

En consecuencia, durante esta iteración todavía no se realizó la implementación de los RESTful Web Services ni de los endpoints correspondientes al backend de la solución.

Por este motivo, no existe documentación mediante OpenAPI/Swagger que deba ser presentada como evidencia en este Sprint.

La documentación de la API REST con Spring Boot y Java se presenta en el [apartado de servicios del Sprint 3](#5236-services-documentation-evidence-for-sprint-review).

La arquitectura planteada para Kinemo considera una RESTful API desarrollada con Spring Boot y Java, la cual posteriormente expondrá las capacidades de los diferentes Bounded Contexts.

##### 5.2.1.7. Software Deployment Evidence for Sprint Review

Durante el Sprint 1, el equipo NeuroSync realizó el despliegue de la primera versión pública de la Landing Page de Kinemo utilizando GitHub Pages.

GitHub Pages permite publicar aplicaciones web estáticas directamente desde un repositorio GitHub, por lo que resulta adecuado para la Landing Page desarrollada con HTML5, CSS3 y JavaScript.

Plataforma de despliegue: GitHub Pages
 Repositorio:
 Branch: main
 URL de la Landing Page:

Para realizar el despliegue se siguió el siguiente procedimiento:

Se integró la versión estable de la Landing Page en la rama main.

Se ingresó a la sección Settings del repositorio.

Se seleccionó la opción Pages.

Se configuró la rama main como fuente del despliegue.

Se seleccionó la carpeta correspondiente a los archivos de la Landing Page.

GitHub Pages procesó los archivos y generó una URL pública.

Se verificó que la Landing Page pudiera visualizarse correctamente desde el navegador.

Evidencia del despliegue

La captura anterior muestra la configuración utilizada para publicar la Landing Page mediante GitHub Pages.

Evidencia de la aplicación desplegada

La captura muestra la versión pública de Kinemo funcionando correctamente desde la URL generada por GitHub Pages.

##### 5.2.1.8. Team Collaboration Insights during Sprint

Durante el Sprint 1, el equipo NeuroSync utilizó GitHub como plataforma central para la colaboración y el control de versiones durante la implementación de Kinemo.

Cada integrante realizó sus contribuciones mediante commits y ramas de trabajo, permitiendo mantener separadas las funcionalidades en desarrollo del código estable del producto.

La utilización de Git permitió mantener un historial de modificaciones e identificar qué cambios fueron realizados durante el Sprint. Asimismo, se establecieron convenciones de nombres para las ramas y mensajes de commits con el objetivo de mejorar la organización y trazabilidad del proyecto.

El flujo de colaboración utilizado contempla que las nuevas funcionalidades sean desarrolladas en ramas independientes y posteriormente integradas al código principal mediante revisión de los cambios.

Para los mensajes de commit se utilizan convenciones como:

feat: para nuevas funcionalidades.

fix: para correcciones.

docs: para documentación.

style: para modificaciones visuales o de formato.

refactor: para reorganización interna del código.

chore: para tareas de configuración o mantenimiento.

A continuación se presentan evidencias de la colaboración realizada durante el Sprint.

Organización GitHub

[https://github.com/orgs/Open-SourceHelper/repositories](https://github.com/orgs/Open-SourceHelper/repositories)

La captura muestra los repositorios utilizados por el equipo NeuroSync para administrar los diferentes componentes del proyecto.

Contributors

Esta evidencia permite identificar la participación de los integrantes mediante las contribuciones realizadas al repositorio.

Network Graph

El Network Graph permite visualizar las diferentes ramas utilizadas durante el desarrollo y la forma en que los cambios fueron integrados al proyecto.

Pull Requests

Los Pull Requests permiten revisar los cambios desarrollados antes de integrarlos a las ramas principales del proyecto, favoreciendo la colaboración y el control de calidad del código.

El trabajo de referencia también documenta esta sección mediante ramas independientes, Pull Requests y Conventional Commits para mantener la trazabilidad del trabajo realizado por el equipo.

#### 5.2.2 Sprint 2 (TB1)

##### 5.2.2.1 Sprint Planning 2

Durante el Sprint 2, el equipo NeuroSync continuó el desarrollo de Kinemo, una plataforma destinada a facilitar la continuidad del cuidado de niños con condiciones del neurodesarrollo.

El trabajo se concentró en la implementación de la aplicación web mediante Angular y TypeScript, el desarrollo de los módulos del prototipo de esa iteración y la integración progresiva de sus funcionalidades en el repositorio compartido.

Se empleó una arquitectura organizada en capas de dominio, aplicación, infraestructura y presentación. Para las pruebas iniciales de comunicación HTTP se utilizó una API REST simulada mediante JSON Server, permitiendo validar operaciones de consulta y registro de información antes de la integración con un backend definitivo.

Los avances se gestionaron mediante ramas de funcionalidades (feature branches), commits y procesos de integración en la rama develop.

| Sprint #                        | Sprint 2                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|---------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Sprint Planning Background      | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Location                        | Reunión virtual.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Attendees (to planning meeting) | Felipe Huamanchumo / Gabriel Vilchez / Fabricio Flores / Matthew Shinko Okuhama Diaz / Cristian Trigoso.                                                                                                                                                                                                                                                                                                                                                                                                     |
| Sprint 1 Review Summary         | Durante el Sprint 1, el equipo NeuroSync desarrolló la primera versión funcional de la Landing Page de Kinemo utilizando HTML, CSS y JavaScript. Se implementaron secciones orientadas a presentar la propuesta de valor, los beneficios para los segmentos objetivo, los planes de suscripción y las preguntas frecuentes. Asimismo, se establecieron las bases de organización del proyecto y el control de versiones mediante GitHub.                                                                     |
| Sprint 1 Retrospective Summary  | Como resultado del primer Sprint, se identificaron oportunidades de mejora relacionadas con la coordinación entre integrantes, la distribución de responsabilidades y la integración del trabajo en el repositorio. Para el Sprint 2, se propuso fortalecer la comunicación del equipo, mantener convenciones de desarrollo y organizar la implementación mediante ramas independientes por funcionalidad.                                                                                                   |
| Sprint Goal & User Stories      | —                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Sprint 2 Goal                   | Implementar las funcionalidades principales del frontend de Kinemo mediante Angular y TypeScript, organizando el desarrollo en los módulos priorizados del prototipo. Se busca integrar progresivamente los módulos en la rama develop, mantener una arquitectura por capas y comprobar las operaciones principales mediante una API REST simulada con JSON Server. Como criterio de cumplimiento, se considerará la implementación e integración de las funcionalidades priorizadas en el Sprint Backlog 2. |

Objetivo del Sprint

Implementar e integrar una primera versión funcional de los principales módulos de la aplicación web Kinemo, estableciendo las bases para la interacción de padres, cuidadores y psicólogos mediante los Bounded Contexts definidos en el diseño del sistema.

Alcance del Sprint

La arquitectura vigente de Kinemo, consolidada después del Sprint 2 y alineada con el capítulo IV, comprende los siguientes cinco Bounded Contexts. Las evidencias del Sprint 2 conservan los nombres técnicos del prototipo anterior cuando son necesarios para rastrear el código.

| Bounded Context                                | Responsabilidad funcional                                                        |
|------------------------------------------------|----------------------------------------------------------------------------------|
| BC01 — Identity & Access Management            | Registro de usuarios, inicio de sesión y gestión de perfiles.                    |
| BC02 — Child Profile & Care Network Management | Perfiles de niños, información clínica, red de cuidado, invitaciones y permisos. |
| BC03 — Crisis Alert Management                 | Activación, notificación, atención y cierre de alertas de crisis.                |
| BC04 — Clinical Guidance & Routine Management  | Pautas clínicas, guías prácticas, rutinas y actividades.                         |
| BC05 — Observation & Crisis History Management | Registro y consulta de episodios, historial, comentarios y revisión profesional. |

Estrategia de desarrollo

Para distribuir el trabajo, los módulos fueron implementados en ramas independientes. Esta organización permitió avanzar en distintos componentes de manera paralela, reduciendo las modificaciones simultáneas sobre el código compartido.

Cada módulo utilizó las convenciones de Angular y TypeScript, incorporando componentes de presentación, entidades de dominio y servicios de infraestructura según las necesidades de sus funcionalidades.

La integración del código se realizó progresivamente hacia develop, donde se resolvieron conflictos de archivos compartidos y se consolidaron las rutas de navegación.

Criterios de verificación del Sprint

Se consideraron como criterios técnicos de revisión:

Incorporación del código correspondiente a los Bounded Contexts desarrollados.

Registro de las rutas necesarias para acceder a las funcionalidades implementadas.

Integración de servicios y componentes de la aplicación web.

Verificación de la compilación del proyecto Angular.

Realización de pruebas funcionales y HTTP de las funcionalidades disponibles.

Registro de evidencia técnica y de colaboración en GitHub.

##### 5.2.2.2 Aspect Leaders and Collaborators

La implementación de Kinemo durante el Sprint 2 requirió coordinación entre los integrantes de NeuroSync, especialmente para desarrollar módulos independientes y posteriormente consolidarlos en una aplicación compartida.

Las responsabilidades técnicas incluyeron el desarrollo de componentes Angular, implementación de modelos de dominio, configuración de servicios, mantenimiento del repositorio e integración de funcionalidades.

Participación verificable en GitHub

| Integrante                  | Evidencia de participación                                                                                                                                         |
|-----------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Felipe Huamanchumo          | Commits relacionados con Dashboard & Reporting, integración de rutas y módulos en develop.                                                                         |
| Fabricio Flores             | Commits relacionados con Routine & Activity Management, Subscription & Payment Management y configuración de servicios.                                            |
| Matthew Shinko Okuhama Diaz | Implementación e integración del módulo histórico de observaciones y crisis, antecedente del BC05 vigente.                                                         |
| Gabriel Vilchez             | Participación en el repositorio compartido, con cambios registrados bajo el usuario GZ-99. La asignación específica de su trabajo en el Sprint 2 debe confirmarse. |
| Cristian Trigoso            | Participación en la implementación e integración registrada con el usuario Crzzz30. La distribución formal de responsabilidades debe confirmarse.                  |

Colaboración durante el Sprint

La estrategia de integración permitió conservar los avances de diferentes desarrolladores. Los conflictos surgidos sobre archivos compartidos, como app.routes.ts, layout.ts y db.json, requirieron combinar las implementaciones para mantener las rutas, componentes y datos de los módulos involucrados.

De esta manera, el equipo avanzó desde implementaciones separadas hacia una aplicación con múltiples Bounded Contexts incorporados.

##### 5.2.2.3 Sprint Backlog 2

El Sprint Backlog 2 registra las tareas y los módulos históricos del prototipo. Sus nombres se conservan para facilitar la trazabilidad y no constituyen la lista de Bounded Contexts vigentes.

| ID     | Actividad                                           | Evidencia técnica                                             | Estado                                                                              |
|--------|-----------------------------------------------------|---------------------------------------------------------------|-------------------------------------------------------------------------------------|
| SB2-01 | Implementación de Identity & Access Management      | Código del módulo identity-access y rutas de autenticación.   | Integrado en código                                                                 |
| SB2-02 | Implementación de Child Profile Management          | Módulo child-profile y sus componentes de presentación.       | Integrado en código                                                                 |
| SB2-03 | Implementación de Care Network Management           | Módulo care-network-management y rutas de redes de cuidado.   | Integrado en código                                                                 |
| SB2-04 | Implementación de Routine & Activity Management     | Módulo routine-activity y configuración de rutas.             | Integrado en código                                                                 |
| SB2-05 | Implementación de Clinical Guidance Management      | Módulo clinical-guidance.                                     | Integrado en código                                                                 |
| SB2-06 | Implementación de Observation & Crisis Management   | Módulo observation-crisis, servicios y componentes.           | Integrado y probado localmente                                                      |
| SB2-07 | Implementación de Dashboard & Reporting             | Módulo dashboard-reporting y rutas correspondientes.          | Integrado en código                                                                 |
| SB2-08 | Implementación de Subscription & Payment Management | Módulo subscription-payment, componentes y rutas.             | Integrado en código                                                                 |
| SB2-09 | Integración de funcionalidades en develop           | Commits de integración de Bounded Contexts.                   | Realizado                                                                           |
| SB2-10 | Configuración de comunicación con servicios         | Servicios HTTP, variables de entorno y JSON Server.           | Configuración implementada                                                          |
| SB2-11 | Verificación de compilación                         | Comando npm run build.                                        | Verificado para la integración de perfiles infantiles y observaciones del prototipo |

Los estados indicados representan avances comprobados en el código y no implican que todos los criterios de aceptación de las User Stories hayan superado pruebas funcionales completas.

##### 5.2.2.4 Development Evidence for Sprint Review

Durante el Sprint 2 se implementaron distintos módulos del frontend del prototipo. La estructura registrada en ese sprint se conserva como evidencia de desarrollo.

La siguiente estructura corresponde a los directorios del frontend del Sprint 2 y se conserva como evidencia histórica:

src/app/

├── identity-access/

├── child-profile/

├── care-network-management/

├── routine-activity/

├── clinical-guidance/

├── observation-crisis/

├── dashboard-reporting/

├── subscription-payment/

└── shared/

Evidencia 1. Organización del código fuente

Los directorios del prototipo muestran cómo se organizó el frontend durante el Sprint 2. La arquitectura vigente se organiza en cinco contextos; los módulos históricos de dashboard y suscripciones no cuentan como contextos vigentes.

Evidencia 2. Arquitectura y componentes implementados

Los módulos contienen modelos de dominio y, según su alcance, servicios, stores, recursos y componentes de presentación. Esta organización permite separar la interfaz de usuario de las responsabilidades de aplicación e infraestructura.

Evidencia 3. Integración de rutas de la aplicación

En el prototipo del Sprint 2, el archivo src/app/app.routes.ts registraba rutas de módulos, incluyendo autenticación, perfiles de niños, redes de cuidado, rutinas, pautas clínicas, observaciones, dashboard y suscripciones.

Evidencia 4. Integración de ramas de desarrollo

El historial de commits muestra los procesos de incorporación de funcionalidades en develop, incluyendo las integraciones de Observation & Crisis Management, Routine & Activity Management, Clinical Guidance Management y otros módulos.

Repositorio de referencia:
[https://github.com/Open-SourceHelper/Frontend-Application/tree/develop](https://github.com/Open-SourceHelper/Frontend-Application/tree/develop)

##### 5.2.2.5 Execution Evidence for Sprint Review

Las evidencias de ejecución tienen como objetivo demostrar el comportamiento de las funcionalidades implementadas desde la interfaz de usuario y los servicios utilizados.

Durante el Sprint 2 se realizaron verificaciones locales sobre la aplicación Angular, comprobando su ejecución y el acceso a diferentes módulos desde la navegación compartida.

Ejecución de la aplicación Kinemo

La aplicación web se ejecuta mediante el servidor de desarrollo de Angular. La interfaz permite acceder a las funcionalidades registradas en el sistema de rutas.

Gestión de perfiles de niños

El módulo Child Profile Management contempla la consulta y gestión de información relacionada con el perfil del niño y sus datos clínicos.

Gestión de observaciones y crisis

El módulo Observation & Crisis Management permite consultar el historial de observaciones, registrar nuevos eventos y clasificar episodios de crisis de acuerdo con su intensidad.

Registro de observaciones

La interfaz de registro permite ingresar una descripción, fecha de ocurrencia y nivel de crisis. Los datos son procesados por los servicios de aplicación y enviados a la API REST simulada.

Resultado de la ejecución

Se comprobó previamente la compilación de la aplicación Angular durante la integración de Observation & Crisis Management con Child Profile Management. Asimismo, se verificó la visualización de los módulos desde el menú de navegación.

La presencia de un módulo en el repositorio o en el menú no demuestra por sí sola que todas sus operaciones hayan sido probadas exitosamente.

##### 5.2.2.6 Services Documentation Evidence for Sprint Review

En el Sprint 2, el módulo histórico de observaciones y crisis (identificado entonces como BC06), antecedente del BC05 vigente, consumió una API REST simulada con JSON Server. La URL local era http://localhost:3000. Angular utilizó datos ficticios y las colecciones se almacenaron en db.json. Esta evidencia corresponde al prototipo del Sprint 2.

- GET /observations: consulta el historial de observaciones. Respuesta esperada: 200 y arreglo JSON.
- POST /observations: registra una observación con childId, caregiverId, description, occurredAt y crisisSeverity. Respuesta esperada: 201 y objeto creado.
- GET /psychologistComments: consulta comentarios. GET /observationEvidences: consulta registros que referencian enlaces de evidencia. Ambas colecciones relacionan sus elementos con la observación mediante observationId.

Ejemplo de un elemento de GET /observations, tomado de los datos de demostración:
```json
{"id":"obs-001","childId":"child-demo-001","caregiverId":"caregiver-demo-001","description":"Completó su rutina de la mañana con apoyo visual.","occurredAt":"2026-10-08T08:00:00-05:00","crisisSeverity":null}
```

Datos de demostración: https://github.com/Open-SourceHelper/Frontend-Application/blob/f0d7f11/db.json
Evidencias archivadas por el equipo:

1. Consulta de evidencias de observación (GET).

![Consulta de evidencias](https://raw.githubusercontent.com/Open-SourceHelper/Report/f1e126b1ddde9dcdf11cc747572ddd2c6406f178/NeuroSync/assets/img/5_2_2_8-team-collaboration-insights-during-sprint/1.JPG)

2. Registro de observación (POST).

![Registro de observación](https://raw.githubusercontent.com/Open-SourceHelper/Report/f1e126b1ddde9dcdf11cc747572ddd2c6406f178/NeuroSync/assets/img/5_2_2_8-team-collaboration-insights-during-sprint/2.JPG)

3. Cuerpo de la solicitud.

![Cuerpo de la solicitud](https://raw.githubusercontent.com/Open-SourceHelper/Report/f1e126b1ddde9dcdf11cc747572ddd2c6406f178/NeuroSync/assets/img/5_2_2_8-team-collaboration-insights-during-sprint/3.JPG)

##### 5.2.2.7 Software Deployment Evidence for Sprint Review

Las dos capturas originales de publicación en Firebase se conservan bajo este apartado en el informe compartido.

Durante el Sprint 2, el equipo NeuroSync realizó el despliegue de la aplicación web Kinemo utilizando Firebase Hosting, un servicio de alojamiento de aplicaciones web proporcionado por Google Firebase.

La aplicación fue desarrollada mediante Angular y TypeScript. Para su publicación, se utilizó la versión compilada del frontend, ubicada en el directorio dist/frontend-application-OP/browser.

El proceso de despliegue permitió transferir los archivos generados hacia Firebase Hosting y publicar una nueva versión de la aplicación.

Información del despliegue:

Plataforma: Firebase Hosting.

Proyecto: kinemo-neurosync.

Repositorio: [https://github.com/Open-SourceHelper/Frontend-Application](https://github.com/Open-SourceHelper/Frontend-Application)

Directorio de distribución: dist/frontend-application-OP/browser

Archivos procesados: 44.

URL pública: [https://kinemo-neurosync.web.app/](https://kinemo-neurosync.web.app/)

Evidencia 1. Proceso de despliegue en Firebase Hosting

Figura del documento compartido. Proceso de despliegue de la aplicación Angular de Kinemo en Firebase Hosting.

La captura evidencia las etapas de publicación, incluyendo la detección de 44 archivos, la transferencia de archivos, la finalización de la versión y su liberación mediante Firebase Hosting. El mensaje release complete confirma que la plataforma completó el proceso de publicación.

Evidencia 2. Confirmación del despliegue

Figura del documento compartido. Confirmación del despliegue exitoso de Kinemo.

La segunda captura muestra el mensaje Deploy complete!, junto con la dirección pública de la aplicación. Esto confirma que Firebase Hosting completó el despliegue y proporcionó una URL para acceder a la versión publicada.

Resultado del despliegue

El despliegue representa un avance importante del Sprint 2, al permitir que la aplicación Angular se encuentre alojada en una plataforma de hosting, sin depender exclusivamente de un servidor de desarrollo local.

Sin embargo, la confirmación del despliegue no demuestra por sí sola que todas las funcionalidades y servicios REST estén operativos en producción. Por ello, corresponde complementar estas evidencias con pruebas de navegación y funcionamiento desde la URL pública.

##### 5.2.2.8 Team Collaboration Insights during Sprint

La colaboración del equipo NeuroSync durante el Sprint 2 se desarrolló principalmente mediante GitHub, utilizando ramas independientes para implementar funcionalidades y una rama compartida para consolidar los avances.

Organización del repositorio

El repositorio Frontend-Application conserva ramas de los módulos del prototipo. Sus nombres históricos se mantienen para rastrear el trabajo del Sprint 2 y no representan la numeración vigente.

Entre ellas se identifican:

feature/identity-access-management

feature/Child-Profile-Management

feature/bc03-Care-Network

feature/bc04-routine-activity-management

feature/clinical-guidance-management

feature/observation-crisis-management

feature/bc07-dashboard-reporting

feature/bc08-subscription-payment-management

Proceso de integración

El historial de GitHub evidencia integraciones realizadas sobre develop.

Entre los registros identificables se encuentran:

| Commit    | Descripción                                                |
|-----------|------------------------------------------------------------|
| 3e3ac3e   | Integración de Observation & Crisis Management en develop. |
| 899fdf44  | Integración de Routine & Activity Management.              |
| 0171212d  | Integración de Subscription & Payment Management.          |
| 1878d899  | Integración de Identity & Access Management.               |
| 957515c9  | Integración de Clinical Guidance Management.               |
| f56afa6a  | Integración de Care Network Management.                    |
| dbb9e012  | Integración de Dashboard & Reporting.                      |

También se registraron commits posteriores destinados a corregir y ajustar la configuración compartida de la aplicación.

Gestión de conflictos

Durante el proceso de integración se identificaron conflictos derivados de modificaciones simultáneas en archivos compartidos.

Los archivos que requirieron especial atención al integrar el módulo histórico de observaciones fueron:

db.json, por la incorporación de colecciones de distintos Bounded Contexts.

src/app/app.routes.ts, por el registro de rutas de navegación.

src/app/shared/presentation/components/layout/layout.ts, por las opciones del menú lateral.

Estos conflictos fueron resueltos conservando las funcionalidades involucradas, y el resultado se incorporó a develop.

Análisis de colaboración

El uso de ramas de funcionalidades facilitó la distribución de tareas y permitió desarrollar diferentes componentes de Kinemo en paralelo.

La integración progresiva también evidenció la necesidad de coordinar los cambios sobre archivos compartidos, especialmente aquellos relacionados con navegación, configuración global y datos de demostración.

Como oportunidad de mejora, se identifica la conveniencia de establecer convenciones comunes para integrar rutas, mantener datos de prueba y ejecutar verificaciones automáticas antes de consolidar los cambios en develop.

#### 5.2.3 Sprint 3 (AV2)

##### 5.2.3.1 Sprint Planning 3

El avance actual conecta Angular con Spring Boot y PostgreSQL mediante IAM.

##### 5.2.3.2 Aspect Leaders and Collaborators

Los historiales identifican contribuciones en API, interfaz, landing y documentación. Véanse los [commits y versiones comprobadas](evidence/current-release.md).

##### 5.2.3.3 Sprint Backlog 3

Alcance técnico incorporado: IAM y cuentas propias, perfiles y red autorizada, alertas, orientaciones y rutinas, historial guiado, revisión profesional y calendario de episodios. Los cambios están integrados en `develop` y en las ramas principales (`main` del backend y `master` del frontend).

##### 5.2.3.4 Development Evidence for Sprint Review

La landing y sus textos ES/EN describen cuentas reales de la aplicación académica; sus botones enlazan al registro o al inicio de sesión. No ofrecen una demo de solo lectura ni acceso a planes del prototipo. Backend y frontend conservan referencias históricas de compatibilidad claramente separadas del flujo IAM.

La [evidencia de versión](evidence/current-release.md) enlaza cada repositorio y el commit evaluado. La implementación comprende los cinco contextos vigentes; los antiguos nombres BC06/BC07/BC08 se conservan únicamente al explicar el prototipo del Sprint 2.

##### 5.2.3.5 Execution Evidence for Sprint Review

Se ejecutó nuevamente la verificación automatizada de backend y frontend. También se capturó un recorrido HTTP local, con una base H2 aislada en memoria y cuentas ficticias, que cubre registro, autenticación, invitación, autorización profesional, rutina, alerta, episodio, comentario, revisión y revocación. Las respuestas están publicadas sin contraseñas ni tokens en [el registro de ejecución](evidence/current-release.md).

Las consultas públicas del despliegue se documentan separadamente. Las pruebas locales no se presentan como pruebas de escritura en PostgreSQL de Render ni como entrevistas con usuarios.

**Capturas de la aplicación desplegada**

Las figuras documentan la interfaz disponible en Render el 2 de diciembre de 2026. Las pruebas de la cuenta familiar se realizaron con un perfil infantil ficticio. Se ocultaron datos de cuenta y registros preexistentes en las vistas que los mostraban.

**Acceso y registro**

![Inicio de sesión](NeuroSync/assets/img/5_2_3_5-execution-evidence/01-login.webp)

*El formulario solicita el correo electrónico y la contraseña de una cuenta registrada.*

![Registro de cuenta](NeuroSync/assets/img/5_2_3_5-execution-evidence/02-register.webp)

*El formulario reúne los datos de alta y permite seleccionar el tipo de usuario.*

**Cuenta familiar**

![Pantalla principal del familiar](NeuroSync/assets/img/5_2_3_5-execution-evidence/03-familiar-pantalla-principal.jpg)

*La vista principal da acceso a los módulos del familiar y presenta el resumen del historial del perfil de demostración.*

![Perfil infantil](NeuroSync/assets/img/5_2_3_5-execution-evidence/04-familiar-perfil-infantil.jpg)

*La tarjeta del perfil ficticio muestra su fecha de nacimiento y el acceso a la edición.*

![Formulario de creación del perfil infantil](NeuroSync/assets/img/5_2_3_5-execution-evidence/05-familiar-formulario-perfil-infantil.jpg)

*El formulario registra el nombre, el apellido y la fecha de nacimiento del perfil infantil de demostración.*

![Red de cuidado](NeuroSync/assets/img/5_2_3_5-execution-evidence/06-familiar-red-cuidado.jpg)

*El módulo reúne el formulario de invitación, la lista de integrantes y el estado de las invitaciones.*

![Formulario de invitación de cuidador](NeuroSync/assets/img/5_2_3_5-execution-evidence/07-familiar-invitacion-cuidador.jpg)

*El formulario muestra un correo de ejemplo y habilita el botón de envío.*

![Autorización de psicología](NeuroSync/assets/img/5_2_3_5-execution-evidence/08-familiar-autorizacion-psicologo.jpg)

*La confirmación de Kinemo registra la autorización profesional para consultar el historial del perfil ficticio.*

![Historial de observaciones y crisis](NeuroSync/assets/img/5_2_3_5-execution-evidence/09-familiar-historial-observaciones-crisis.jpg)

*El historial reúne los indicadores del perfil seleccionado, el gráfico mensual y los filtros de la línea de tiempo.*

![Formulario de registro de observaciones](NeuroSync/assets/img/5_2_3_5-execution-evidence/10-familiar-formulario-observacion.jpg)

*El primer paso del formulario documenta la descripción de una observación ficticia y su fecha.*

![Detalle de una observación](NeuroSync/assets/img/5_2_3_5-execution-evidence/11-familiar-detalle-observacion.jpg)

*El panel de detalle muestra el registro ficticio y los apartados de evidencia visual y comentarios del profesional.*

![Filtros del historial](NeuroSync/assets/img/5_2_3_5-execution-evidence/12-familiar-filtros-historial.jpg)

*El filtro por tipo muestra la observación del perfil ficticio en la línea de tiempo.*

![Módulo de alertas](NeuroSync/assets/img/5_2_3_5-execution-evidence/13-familiar-modulo-alertas.jpg)

*El módulo muestra el perfil seleccionado y los controles de la pulsera simulada y de la alerta manual.*

![Simulación de una alerta](NeuroSync/assets/img/5_2_3_5-execution-evidence/14-familiar-simulacion-alerta.jpg)

*El simulador de pulsera muestra la cuenta regresiva previa al envío del evento de prueba.*

![Rutinas y actividades](NeuroSync/assets/img/5_2_3_5-execution-evidence/15-familiar-rutinas-actividades.jpg)

*La rutina ficticia presenta una actividad de lectura, su duración y las acciones de seguimiento.*

![Temporizador de actividades](NeuroSync/assets/img/5_2_3_5-execution-evidence/16-familiar-temporizador-actividades.jpg)

*La configuración del temporizador permite indicar los minutos de transición y seleccionar el tipo de aviso.*

![Guías prácticas](NeuroSync/assets/img/5_2_3_5-execution-evidence/17-familiar-guias-practicas.jpg)

*El catálogo presenta orientaciones generales sobre rutinas, pautas y registro de observaciones.*

![Mi perfil](NeuroSync/assets/img/5_2_3_5-execution-evidence/18-familiar-mi-perfil.jpg)

*La pantalla de la cuenta permite consultar el rol y editar datos personales.*

**Cuenta cuidadora**

![Pantalla principal del cuidador](NeuroSync/assets/img/5_2_3_5-execution-evidence/19-cuidador-pantalla-principal.jpg)

*La pantalla Mis vinculaciones reúne los perfiles autorizados y las invitaciones recibidas. La cuenta de demostración muestra ambos listados vacíos.*

##### 5.2.3.6 Services Documentation Evidence for Sprint Review

- [Swagger UI público](https://backend-application-csvx.onrender.com/swagger-ui/index.html).
- [Contrato OpenAPI JSON](https://backend-application-csvx.onrender.com/v3/api-docs).
- [Salud de API y base de datos](https://backend-application-csvx.onrender.com/health).
- [Resultados de pruebas y respuestas HTTP reales](evidence/current-release.md).

Swagger es visible sin cuenta. Para ejecutar operaciones protegidas, se registra una cuenta en `POST /api/v1/users`, se obtiene un token con `POST /api/v1/tokens` y se pega en **Authorize → bearerAuth**. Consultar la documentación no concede acceso a datos: la API exige sesión y autorización sobre el niño.

BC02 expone perfiles y red; BC03 alertas y sus transiciones; BC04 rutinas, actividades, apoyos, catálogo general de guías y pautas individuales con borrador/publicación; BC05 episodios, filtros, imágenes privadas, PDF, comentarios y revisión. Los contratos actuales están en OpenAPI; las rutas y ejemplos JSON Server de 5.2.2.6 son históricos.

##### 5.2.3.7 Software Deployment Evidence for Sprint Review

La [evidencia de entrega](evidence/current-release.md) registra los commits publicados, el estado de despliegue y consultas HTTP realizadas. Landing: https://open-sourcehelper.github.io/Landing-Page/. Frontend: https://frontend-application-1.onrender.com/login. Backend: https://backend-application-csvx.onrender.com. Render utiliza PostgreSQL y el perfil `evaluation` con IAM; ese nombre de perfil no habilita cuentas predeterminadas.

##### 5.2.3.8 Team Collaboration Insights during Sprint

Los historiales de [frontend](https://github.com/Open-SourceHelper/Frontend-Application/commits/master/), [backend](https://github.com/Open-SourceHelper/Backend-Application/commits/main/) y [landing](https://github.com/Open-SourceHelper/Landing-Page/commits/main/) conservan la trazabilidad.

#### 5.2.4 Sprint 4 (TB2)

##### 5.2.4.1 Sprint Planning 4

| Campo | Registro de cierre |
|---|---|
| Sprint | 4, entrega TB2 |
| Fecha de consolidación | 2 de diciembre de 2026, America/Lima |
| Objetivo | Consolidar los cinco contextos integrados, mejorar la experiencia bilingüe, demostrar un servicio externo útil y relacionar el informe con pruebas y despliegues verificables. |
| Entradas | Backlog vigente, observaciones de coherencia documental, commits del equipo, enunciado final y resultados de la revisión técnica. |
| Responsabilidad de coordinación | Fabricio Flores Chavez, Team Leader. |
| Criterio de terminado técnico | Compilación y suites correctas, contratos conservados, pruebas de autorización, capturas sin secretos, ramas integradas y despliegue Live comprobado con consultas públicas. |
| Criterio de terminado académico | Informe y archivos de entrega revisados, validación real por segmentos y videos finales publicados con formato y duración del Statement. |
| Estado del cierre | La evidencia técnica se registra en los apartados de ejecución, servicios y despliegue. |

El alcance del sprint se relaciona con los cambios incorporados, sus resultados y las evidencias de ejecución.

##### 5.2.4.2 Aspect Leaders and Collaborators

| Aspecto | Responsabilidad y evidencia |
|---|---|
| Coordinación e integración | Fabricio Flores Chavez coordina el cierre; los cambios integrados se identifican por commit y pruebas. |
| Perfiles y red de cuidado | Los aportes de Felipe Marcelo Huamanchumo Chicchon y Gabriel Alejandro Vilchez Vite se conservan en los antecedentes y en el historial de los contextos de perfiles/red. |
| Alertas y seguimiento | Las contribuciones BC03 de Matthew Shinko Okuhama Diaz y las pruebas de integración se consultan en los historiales del backend y en los antecedentes del informe. |
| Diseño y arquitectura | Cristian Joseph Trigoso Garrido contribuye a la actualización de los diagramas de diseño y arquitectura. |
| Informe y evidencias | Se conservan portada, correcciones de rutas y capturas del equipo; las nuevas capturas indican su entorno. |

La participación individual se presenta en el informe elaborado por el Team Leader.

##### 5.2.4.3 Sprint Backlog 4

| Ítem | Historia o necesidad | Resultado y verificación |
|---|---|---|
| TB2-01 | US19, pautas individuales | Tres estructuras editables; revisión antes de guardar; DRAFT y publicación separada; permisos del autor. |
| TB2-02 | Navegación landing/web | Enlace de regreso al sitio principal desde el inicio de sesión y reproducción voluntaria del video recibido. |
| TB2-03 | i18n/a11y | Inglés inicial, selección persistida de español, etiquetas y controles accesibles; el contenido escrito por usuarios no se traduce automáticamente. |
| TB2-04 | Servicio externo y apoyos de rutina | Consulta a ARASAAC por actividades generales, selección explícita y almacenamiento mediante el endpoint autorizado existente. |
| TB2-05 | Regresión de los cinco contextos | Suites backend/frontend y recorrido HTTP aislado: registro, permisos, perfiles, invitaciones, alertas, rutinas, episodios y revocación. |
| TB2-06 | Informe final | Sprint 4, sincronización de capítulos, conclusiones relacionadas con el alcance, bibliografía y guiones. |
| TB2-07 | Presentación y validación | Diseño de tareas por segmento y estructura de presentación del producto y del proceso de trabajo. |

US20 y US49 se mantienen fuera de esta versión.

##### 5.2.4.4 Development Evidence for Sprint Review

El frontend mantiene los cinco contextos IAM y añade componentes de presentación reutilizables: selección de plantillas, catálogo de pictogramas y selección/traducción de idioma. La API existente continúa comprobando autorización sobre el niño. No se agrega una identidad anónima para modificar datos ni se relaja la seguridad para usar Swagger.

La integración externa utiliza la API oficial de ARASAAC: búsqueda por términos de actividades predefinidos, sin nombre, diagnóstico, correo, token ni identificador del niño. Se filtran resultados y se limita la cantidad de imágenes; la elección del usuario descarga el PNG y lo envía al endpoint existente de apoyos visuales. Un fallo del proveedor mantiene disponible la subida de una imagen propia. Los pictogramas conservan atribución a Sergio Palao, ARASAAC y Gobierno de Aragón, bajo CC BY-NC-SA. El uso actual es académico no comercial; una explotación comercial requiere revisar la licencia y obtener los permisos o recursos correspondientes.

La evidencia técnica y los commits de la versión se presentan en [el registro vigente](evidence/current-release.md).

##### 5.2.4.5 Execution Evidence for Sprint Review

Las capturas siguientes pertenecen al recorrido local sobre la aplicación compilada y una base H2 aislada en memoria, salvo las identificadas expresamente como despliegue público. Los perfiles y registros son ficticios. No se incluyen JWT, contraseñas ni pacientes de PostgreSQL.

![Inicio de sesión en inglés, entorno local](NeuroSync/assets/img/5_2_4_5-execution-evidence/01-login-en-local.jpg)

El idioma inicial es inglés sin preferencia guardada.

![Selección de español, entorno local](NeuroSync/assets/img/5_2_4_5-execution-evidence/02-login-es-local.jpg)

La selección de español cambia las etiquetas y se conserva para las siguientes visitas.

![Vinculación profesional, datos ficticios locales](NeuroSync/assets/img/5_2_4_5-execution-evidence/03-connections-local.jpg)

La familia administra la autorización por perfil; crear una cuenta profesional no concede acceso automático.

![Rutina y catálogo externo, entorno local](NeuroSync/assets/img/5_2_4_5-execution-evidence/04-pictograms-local.jpg)

La consulta externa usa actividades generales y la selección se guarda como apoyo visual de una actividad autorizada.

![Pautas y paciente seleccionado, entorno local](NeuroSync/assets/img/5_2_4_5-execution-evidence/05-guidelines-local.jpg)

El profesional identifica al paciente y conserva el control del borrador y su publicación.

![Historial autorizado, datos ficticios locales](NeuroSync/assets/img/5_2_4_5-execution-evidence/06-history-local.jpg)

Se consultan episodios, seguimiento y filtros del perfil autorizado.

![Calendario de episodios, entorno local](NeuroSync/assets/img/5_2_4_5-execution-evidence/07-calendar-local.jpg)

El calendario representa episodios registrados, no una agenda de citas.

![Inicio de sesión publicado en Render](NeuroSync/assets/img/5_2_4_5-execution-evidence/08-login-render.jpg)

La aplicación publicada muestra el selector de idioma y el enlace de regreso a la landing.

![Landing publicada en GitHub Pages](NeuroSync/assets/img/5_2_4_5-execution-evidence/09-landing-public.jpg)

La landing presenta el producto y enlaza con registro e inicio de sesión de la aplicación vigente.

![Documentación pública del backend](NeuroSync/assets/img/5_2_4_5-execution-evidence/10-swagger-public.jpg)

Swagger permite consultar el contrato; las operaciones de datos mantienen autenticación y permisos.

Los resultados automatizados, las solicitudes HTTP y las comprobaciones del despliegue complementan las capturas en la [evidencia técnica](evidence/current-release.md).

##### 5.2.4.6 Services Documentation Evidence for Sprint Review

[Swagger público](https://backend-application-csvx.onrender.com/swagger-ui/index.html), [OpenAPI](https://backend-application-csvx.onrender.com/v3/api-docs) y [salud](https://backend-application-csvx.onrender.com/health) permiten consultar el contrato. Registro y obtención de token son públicos; las operaciones de pacientes requieren JWT y permisos. Authorize recibe el token, no la contraseña. Las respuestas 401 y 403 diferencian ausencia de sesión y falta de permiso.

El catálogo externo tiene [documentación oficial](https://arasaac.org/developers/api) y [condiciones de uso](https://arasaac.org/terms-of-use). La consulta de pictogramas no reutiliza la cabecera Authorization de Kinemo. Los mensajes generales de la API disponen de recursos en inglés/español y el contrato público utiliza inglés como idioma inicial.

##### 5.2.4.7 Software Deployment Evidence for Sprint Review

Landing en GitHub Pages; frontend estático y backend Docker en Render; persistencia publicada en PostgreSQL. El perfil de ejecución `evaluation` conserva IAM. Se verifica el estado Live y el commit antes de considerar terminado un despliegue. [Registro de versiones y consultas](evidence/current-release.md).

El plan Free de Render puede suspender el backend; una primera solicitud puede esperar el arranque. Se informa al usuario durante la preparación y no se interpreta la disponibilidad inmediata del frontend como prueba de que la API ya inició. Se conserva el plan gratuito por decisión del equipo.

##### 5.2.4.8 Team Collaboration Insights during Sprint

La integración final conserva los commits previos de portada, rutas de imágenes, diagramas y capturas. Se consulta el remoto antes de publicar, se usan avances normales y se sincronizan las ramas principales y de integración. Los historiales de [Report](https://github.com/Open-SourceHelper/Report/commits/main/), [backend](https://github.com/Open-SourceHelper/Backend-Application/commits/main/), [frontend](https://github.com/Open-SourceHelper/Frontend-Application/commits/master/) y [landing](https://github.com/Open-SourceHelper/Landing-Page/commits/main/) permiten revisar autoría y cambios.

Las pruebas antes de publicar y la separación entre los datos locales y producción forman parte del proceso de integración.

### 5.3 Validation Interviews

#### 5.3.1 Diseño de Entrevistas

La validación se organiza por segmento: familia, cuidador y psicología. Las tareas comprueban comprensión de la landing, localización de perfiles autorizados, rutinas y seguimiento. El registro distingue éxito sin ayuda, con ayuda o tarea no completada, junto con las observaciones de la sesión y la autorización de uso de imagen.

#### 5.3.2 Registro de Entrevistas

##### Entrevista de validación — Ximena Castillo

**Participante:** Ximena Castillo.

**Video de la entrevista:** [Ver entrevista en YouTube](https://youtu.be/loZ0si5hxtY).

#### 5.3.3 Evaluaciones según heurísticas

**Tipo de evaluación:** revisión técnica de la interfaz basada en tareas. **Aplicación:** Kinemo, versión consolidada para TB2. **Curso/NRC:** 1ASI0729, 7793. Se utiliza la escala 1–4 del Anexo D: superficial, menor, mayor y crítico.

Tareas revisadas: iniciar sesión, cambiar idioma, identificar un perfil autorizado, elegir un apoyo visual, guardar una pauta como borrador y consultar historial/calendario. Quedan fuera la recuperación por correo, notificaciones externas y sensores físicos.

| Hallazgo | Evidencia y principio | Severidad | Resultado o acción |
|---|---|---|---|
| Inicio lento tras suspensión | Arranque del backend Free y mensaje de preparación; visibilidad del estado del sistema. | 3 | Se informa la preparación; la suspensión permanece como límite del alojamiento gratuito. |
| Idioma inicial inconsistente con el enunciado | Inicio y etiquetas principales en español; consistencia e inclusión. | 2 | Se incorpora inglés inicial y selección persistida de español; no se traducen automáticamente registros clínicos escritos por personas. |
| Dificultad para volver al sitio público | Navegación desde el inicio de sesión; libertad y control. | 2 | Enlace visible Volver a la página principal, comprobado contra la landing. |
| Riesgo de reemplazar un borrador | Selección de otra plantilla con texto existente; prevención de errores. | 3 | Confirmación explícita para reemplazar y opción de conservar el texto. |
| Dependencia del catálogo externo | Respuesta no disponible; recuperación ante errores. | 2 | Mensaje comprensible y conservación de la subida de imagen propia; prueba de respuesta 503. |

Las capturas de 5.2.4.5 y los resultados automatizados respaldan los hallazgos de esta revisión técnica.

### 5.4 Video About-the-Product

## Conclusiones

### Conclusiones y recomendaciones

#### Conclusión 1

La versión vigente se organiza en cinco bounded contexts. El Sprint 2 conserva la distribución histórica del prototipo; no se presenta como una arquitectura actual de ocho contextos.

#### Conclusión 2

La implementación mediante Angular y TypeScript permitió desarrollar componentes de interfaz, modelos de dominio y servicios organizados según las responsabilidades de cada módulo, proporcionando una base para posteriores integraciones.

#### Conclusión 3

JSON Server fue el soporte del prototipo anterior. La versión actual integra Angular, Spring Boot, IAM y PostgreSQL en Render; las verificaciones locales y públicas se documentan por separado con sus resultados y límites.

#### Conclusión 4

El uso de GitHub, ramas independientes y commits facilitó el trabajo colaborativo del equipo. Sin embargo, los conflictos encontrados durante los procesos de integración demostraron la importancia de mantener criterios compartidos para modificar archivos comunes.

#### Conclusión 5

La autenticación y la integración de los cinco contextos ya están incorporadas.

#### Recomendaciones

Se recomienda conservar y ejecutar las pruebas automatizadas existentes y mantener trazabilidad entre historia, contrato, resultado de prueba y commit publicado.

### Conclusiones de la entrega final

La solución final integra identidad y acceso, perfiles y red de cuidado, alertas, orientaciones/rutinas e historial. Los contratos y pruebas técnicas permiten comprobar que una cuenta solo consulta los niños autorizados y que la publicación de pautas conserva intervención profesional. Este resultado respalda la viabilidad técnica de compartir información dentro de la red; no demuestra por sí solo una mejora clínica ni reducción de crisis.

El supuesto Lean UX de que centralizar información puede facilitar la coordinación se materializa en perfiles, episodios, comentarios, rutinas y pautas. Las pruebas técnicas comprueban la ejecución de esos flujos; la satisfacción y utilidad percibida requieren observación de las tareas de cada segmento.

El catálogo externo reduce la necesidad de buscar manualmente una imagen para ciertas actividades y conserva elección del usuario, atribución y permisos de almacenamiento. Sus recursos se utilizan bajo licencia no comercial; una explotación comercial requiere revisar permisos antes de escalar el modelo de negocio.

La integración de los repositorios y la sincronización de capítulos reducen discrepancias entre el código y el informe. La suspensión del backend gratuito continúa afectando el primer ingreso, aunque la interfaz informa la preparación. No se promete un tiempo fijo de respuesta ni funcionamiento como alarma médica en segundo plano.

Se recomienda mantener las pruebas de regresión, conservar autorizaciones por niño y priorizar US20 y US49 en una ampliación del alcance. La pulsera permanece simulada y no hay procesamiento de pagos ni agenda de citas.

### Video About-the-Team

## Bibliografía

#### Angular. (s. f.). Angular documentation. [https://angular.dev/](https://angular.dev/)

#### GitHub. (s. f.). GitHub Docs. [https://docs.github.com/](https://docs.github.com/)

#### GitHub. (s. f.). About GitHub Pages. [https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

#### JSON Server. (s. f.). JSON Server [Repositorio de software]. GitHub. [https://github.com/typicode/json-server](https://github.com/typicode/json-server)

#### Mozilla. (s. f.). HTTP request methods. MDN Web Docs. [https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)

#### Open-SourceHelper. (2026). Frontend-Application [Repositorio de código fuente]. GitHub. [https://github.com/Open-SourceHelper/Frontend-Application](https://github.com/Open-SourceHelper/Frontend-Application)

#### Open-SourceHelper. (2026). Landing-Page [Repositorio de código fuente]. GitHub. [https://github.com/Open-SourceHelper/Landing-Page](https://github.com/Open-SourceHelper/Landing-Page)

#### Open-SourceHelper. (2026). Report [Repositorio de documentación]. GitHub. [https://github.com/Open-SourceHelper/Report](https://github.com/Open-SourceHelper/Report)

#### Spring. (s. f.). Spring Boot y Spring Security. [Documentación oficial](https://docs.spring.io/spring-boot/index.html), [seguridad](https://docs.spring.io/spring-security/reference/).

#### PostgreSQL Global Development Group. (s. f.). PostgreSQL documentation. [https://www.postgresql.org/docs/](https://www.postgresql.org/docs/).

#### ARASAAC. (s. f.). API y condiciones de uso de pictogramas. [API](https://arasaac.org/developers/api), [CC BY-NC-SA y atribución](https://arasaac.org/terms-of-use).

#### Render. (s. f.). Deploys y servicios gratuitos. [https://render.com/docs/deploys](https://render.com/docs/deploys), [https://render.com/docs/free](https://render.com/docs/free).

## Anexos

### Anexo B. Repositorios del proyecto

| Producto               | Repositorio                                                                                                            |
|------------------------|------------------------------------------------------------------------------------------------------------------------|
| Reporte del proyecto   | [https://github.com/Open-SourceHelper/Report](https://github.com/Open-SourceHelper/Report)                             |
| Aplicación web Angular | [https://github.com/Open-SourceHelper/Frontend-Application](https://github.com/Open-SourceHelper/Frontend-Application) |
| Landing Page           | [https://github.com/Open-SourceHelper/Landing-Page](https://github.com/Open-SourceHelper/Landing-Page)                 |
| API Java | [Backend de Kinemo](https://github.com/Open-SourceHelper/Backend-Application) |

### Anexo C. Evidencias de desarrollo y colaboración

Las capturas de los servicios HTTP del BC06 se encuentran documentadas en el apartado 5.2.2.6 Services Documentation Evidence for Sprint Review, por lo que no es necesario duplicarlas en este anexo.

### Anexo D. Evidencias de despliegue

**URL de Landing Page:** [https://open-sourcehelper.github.io/Landing-Page/](https://open-sourcehelper.github.io/Landing-Page/)

**URL del Frontend:** [https://frontend-application-1.onrender.com/login](https://frontend-application-1.onrender.com/login)


### Anexo E. Videos de Exposiciones
