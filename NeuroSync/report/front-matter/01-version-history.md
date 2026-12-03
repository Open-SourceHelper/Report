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

- [Evidencia técnica de la entrega](../../../evidence/current-release.md)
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
