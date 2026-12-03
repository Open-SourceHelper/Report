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
