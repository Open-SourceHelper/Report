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

Los historiales identifican contribuciones en API, interfaz, landing y documentación. Véanse los [commits y versiones comprobadas](../../evidence/current-release.md).

##### 5.2.3.3 Sprint Backlog 3

Alcance técnico incorporado: IAM y cuentas propias, perfiles y red autorizada, alertas, orientaciones y rutinas, historial guiado, revisión profesional y calendario de episodios. Los cambios están integrados en `develop` y en las ramas principales (`main` del backend y `master` del frontend).

##### 5.2.3.4 Development Evidence for Sprint Review

La landing y sus textos ES/EN describen cuentas reales de la aplicación académica; sus botones enlazan al registro o al inicio de sesión. No ofrecen una demo de solo lectura ni acceso a planes del prototipo. Backend y frontend conservan referencias históricas de compatibilidad claramente separadas del flujo IAM.

La [evidencia de versión](../../evidence/current-release.md) enlaza cada repositorio y el commit evaluado. La implementación comprende los cinco contextos vigentes; los antiguos nombres BC06/BC07/BC08 se conservan únicamente al explicar el prototipo del Sprint 2.

##### 5.2.3.5 Execution Evidence for Sprint Review

Se ejecutó nuevamente la verificación automatizada de backend y frontend. También se capturó un recorrido HTTP local, con una base H2 aislada en memoria y cuentas ficticias, que cubre registro, autenticación, invitación, autorización profesional, rutina, alerta, episodio, comentario, revisión y revocación. Las respuestas están publicadas sin contraseñas ni tokens en [el registro de ejecución](../../evidence/current-release.md).

Las consultas públicas del despliegue se documentan separadamente. Las pruebas locales no se presentan como pruebas de escritura en PostgreSQL de Render ni como entrevistas con usuarios.

**Capturas de la aplicación desplegada**

Las figuras documentan la interfaz disponible en Render el 2 de diciembre de 2026. Las pruebas de la cuenta familiar se realizaron con un perfil infantil ficticio. Se ocultaron datos de cuenta y registros preexistentes en las vistas que los mostraban.

**Acceso y registro**

![Inicio de sesión](../assets/img/5_2_3_5-execution-evidence/01-login.webp)

*El formulario solicita el correo electrónico y la contraseña de una cuenta registrada.*

![Registro de cuenta](../assets/img/5_2_3_5-execution-evidence/02-register.webp)

*El formulario reúne los datos de alta y permite seleccionar el tipo de usuario.*

**Cuenta familiar**

![Pantalla principal del familiar](../assets/img/5_2_3_5-execution-evidence/03-familiar-pantalla-principal.jpg)

*La vista principal da acceso a los módulos del familiar y presenta el resumen del historial del perfil de demostración.*

![Perfil infantil](../assets/img/5_2_3_5-execution-evidence/04-familiar-perfil-infantil.jpg)

*La tarjeta del perfil ficticio muestra su fecha de nacimiento y el acceso a la edición.*

![Formulario de creación del perfil infantil](../assets/img/5_2_3_5-execution-evidence/05-familiar-formulario-perfil-infantil.jpg)

*El formulario registra el nombre, el apellido y la fecha de nacimiento del perfil infantil de demostración.*

![Red de cuidado](../assets/img/5_2_3_5-execution-evidence/06-familiar-red-cuidado.jpg)

*El módulo reúne el formulario de invitación, la lista de integrantes y el estado de las invitaciones.*

![Formulario de invitación de cuidador](../assets/img/5_2_3_5-execution-evidence/07-familiar-invitacion-cuidador.jpg)

*El formulario muestra un correo de ejemplo y habilita el botón de envío.*

![Autorización de psicología](../assets/img/5_2_3_5-execution-evidence/08-familiar-autorizacion-psicologo.jpg)

*La confirmación de Kinemo registra la autorización profesional para consultar el historial del perfil ficticio.*

![Historial de observaciones y crisis](../assets/img/5_2_3_5-execution-evidence/09-familiar-historial-observaciones-crisis.jpg)

*El historial reúne los indicadores del perfil seleccionado, el gráfico mensual y los filtros de la línea de tiempo.*

![Formulario de registro de observaciones](../assets/img/5_2_3_5-execution-evidence/10-familiar-formulario-observacion.jpg)

*El primer paso del formulario documenta la descripción de una observación ficticia y su fecha.*

![Detalle de una observación](../assets/img/5_2_3_5-execution-evidence/11-familiar-detalle-observacion.jpg)

*El panel de detalle muestra el registro ficticio y los apartados de evidencia visual y comentarios del profesional.*

![Filtros del historial](../assets/img/5_2_3_5-execution-evidence/12-familiar-filtros-historial.jpg)

*El filtro por tipo muestra la observación del perfil ficticio en la línea de tiempo.*

![Módulo de alertas](../assets/img/5_2_3_5-execution-evidence/13-familiar-modulo-alertas.jpg)

*El módulo muestra el perfil seleccionado y los controles de la pulsera simulada y de la alerta manual.*

![Simulación de una alerta](../assets/img/5_2_3_5-execution-evidence/14-familiar-simulacion-alerta.jpg)

*El simulador de pulsera muestra la cuenta regresiva previa al envío del evento de prueba.*

![Rutinas y actividades](../assets/img/5_2_3_5-execution-evidence/15-familiar-rutinas-actividades.jpg)

*La rutina ficticia presenta una actividad de lectura, su duración y las acciones de seguimiento.*

![Temporizador de actividades](../assets/img/5_2_3_5-execution-evidence/16-familiar-temporizador-actividades.jpg)

*La configuración del temporizador permite indicar los minutos de transición y seleccionar el tipo de aviso.*

![Guías prácticas](../assets/img/5_2_3_5-execution-evidence/17-familiar-guias-practicas.jpg)

*El catálogo presenta orientaciones generales sobre rutinas, pautas y registro de observaciones.*

![Mi perfil](../assets/img/5_2_3_5-execution-evidence/18-familiar-mi-perfil.jpg)

*La pantalla de la cuenta permite consultar el rol y editar datos personales.*

**Cuenta cuidadora**

![Pantalla principal del cuidador](../assets/img/5_2_3_5-execution-evidence/19-cuidador-pantalla-principal.jpg)

*La pantalla Mis vinculaciones reúne los perfiles autorizados y las invitaciones recibidas. La cuenta de demostración muestra ambos listados vacíos.*

##### 5.2.3.6 Services Documentation Evidence for Sprint Review

- [Swagger UI público](https://backend-application-csvx.onrender.com/swagger-ui/index.html).
- [Contrato OpenAPI JSON](https://backend-application-csvx.onrender.com/v3/api-docs).
- [Salud de API y base de datos](https://backend-application-csvx.onrender.com/health).
- [Resultados de pruebas y respuestas HTTP reales](../../evidence/current-release.md).

Swagger es visible sin cuenta. Para ejecutar operaciones protegidas, se registra una cuenta en `POST /api/v1/users`, se obtiene un token con `POST /api/v1/tokens` y se pega en **Authorize → bearerAuth**. Consultar la documentación no concede acceso a datos: la API exige sesión y autorización sobre el niño.

BC02 expone perfiles y red; BC03 alertas y sus transiciones; BC04 rutinas, actividades, apoyos, catálogo general de guías y pautas individuales con borrador/publicación; BC05 episodios, filtros, imágenes privadas, PDF, comentarios y revisión. Los contratos actuales están en OpenAPI; las rutas y ejemplos JSON Server de 5.2.2.6 son históricos.

##### 5.2.3.7 Software Deployment Evidence for Sprint Review

La [evidencia de entrega](../../evidence/current-release.md) registra los commits publicados, el estado de despliegue y consultas HTTP realizadas. Landing: https://open-sourcehelper.github.io/Landing-Page/. Frontend: https://frontend-application-1.onrender.com/login. Backend: https://backend-application-csvx.onrender.com. Render utiliza PostgreSQL y el perfil `evaluation` con IAM; ese nombre de perfil no habilita cuentas predeterminadas.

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

La evidencia técnica y los commits de la versión se presentan en [el registro vigente](../../evidence/current-release.md).

##### 5.2.4.5 Execution Evidence for Sprint Review

Las capturas siguientes pertenecen al recorrido local sobre la aplicación compilada y una base H2 aislada en memoria, salvo las identificadas expresamente como despliegue público. Los perfiles y registros son ficticios. No se incluyen JWT, contraseñas ni pacientes de PostgreSQL.

![Inicio de sesión en inglés, entorno local](../assets/img/5_2_4_5-execution-evidence/01-login-en-local.jpg)

El idioma inicial es inglés sin preferencia guardada.

![Selección de español, entorno local](../assets/img/5_2_4_5-execution-evidence/02-login-es-local.jpg)

La selección de español cambia las etiquetas y se conserva para las siguientes visitas.

![Vinculación profesional, datos ficticios locales](../assets/img/5_2_4_5-execution-evidence/03-connections-local.jpg)

La familia administra la autorización por perfil; crear una cuenta profesional no concede acceso automático.

![Rutina y catálogo externo, entorno local](../assets/img/5_2_4_5-execution-evidence/04-pictograms-local.jpg)

La consulta externa usa actividades generales y la selección se guarda como apoyo visual de una actividad autorizada.

![Pautas y paciente seleccionado, entorno local](../assets/img/5_2_4_5-execution-evidence/05-guidelines-local.jpg)

El profesional identifica al paciente y conserva el control del borrador y su publicación.

![Historial autorizado, datos ficticios locales](../assets/img/5_2_4_5-execution-evidence/06-history-local.jpg)

Se consultan episodios, seguimiento y filtros del perfil autorizado.

![Calendario de episodios, entorno local](../assets/img/5_2_4_5-execution-evidence/07-calendar-local.jpg)

El calendario representa episodios registrados, no una agenda de citas.

![Inicio de sesión publicado en Render](../assets/img/5_2_4_5-execution-evidence/08-login-render.jpg)

La aplicación publicada muestra el selector de idioma y el enlace de regreso a la landing.

![Landing publicada en GitHub Pages](../assets/img/5_2_4_5-execution-evidence/09-landing-public.jpg)

La landing presenta el producto y enlaza con registro e inicio de sesión de la aplicación vigente.

![Documentación pública del backend](../assets/img/5_2_4_5-execution-evidence/10-swagger-public.jpg)

Swagger permite consultar el contrato; las operaciones de datos mantienen autenticación y permisos.

Los resultados automatizados, las solicitudes HTTP y las comprobaciones del despliegue complementan las capturas en la [evidencia técnica](../../evidence/current-release.md).

##### 5.2.4.6 Services Documentation Evidence for Sprint Review

[Swagger público](https://backend-application-csvx.onrender.com/swagger-ui/index.html), [OpenAPI](https://backend-application-csvx.onrender.com/v3/api-docs) y [salud](https://backend-application-csvx.onrender.com/health) permiten consultar el contrato. Registro y obtención de token son públicos; las operaciones de pacientes requieren JWT y permisos. Authorize recibe el token, no la contraseña. Las respuestas 401 y 403 diferencian ausencia de sesión y falta de permiso.

El catálogo externo tiene [documentación oficial](https://arasaac.org/developers/api) y [condiciones de uso](https://arasaac.org/terms-of-use). La consulta de pictogramas no reutiliza la cabecera Authorization de Kinemo. Los mensajes generales de la API disponen de recursos en inglés/español y el contrato público utiliza inglés como idioma inicial.

##### 5.2.4.7 Software Deployment Evidence for Sprint Review

Landing en GitHub Pages; frontend estático y backend Docker en Render; persistencia publicada en PostgreSQL. El perfil de ejecución `evaluation` conserva IAM. Se verifica el estado Live y el commit antes de considerar terminado un despliegue. [Registro de versiones y consultas](../../evidence/current-release.md).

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
