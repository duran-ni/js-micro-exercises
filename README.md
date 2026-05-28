# Validación Modular con JavaScript y Testing Automatizado

#  📝 Descripción
Este proyecto consiste en el desarrollo y despliegue de una solución algorítmica diseñada para exponer el potencial de JavaScript moderno (ES6+) y el testing automatizado en el ecosistema Frontend actual.

A través de un enfoque práctico y minimalista, se demuestra cómo la programación modular puede transformar el desarrollo de microejercicios tradicionales —muchas veces propensos al código acoplado y difícil de mantener— en un sistema de lógica escalable, testeable y altamente eficiente.

El núcleo práctico del proyecto se centra en la implementación y prueba en vivo de una función validadora de cadenas de texto (Check English Word), aislando por completo la lógica de negocio en módulos independientes, estructurando los estilos de la interfaz con SASS modular bajo la metodología BEM, e integrando un riguroso control de versiones basado en ramas funcionales de Git.

#  🔍 Análisis
## El Problema del Desarrollo No Estructurado
A medida que los scripts de las aplicaciones web crecen, el código monolítico y sin pruebas unitarias tiende a sufrir de falta de fiabilidad y regresiones. La lógica de negocio se mezcla con la manipulación del DOM, las funciones se vuelven excesivamente largas y difíciles de reutilizar, y la ausencia de un entorno de pruebas obliga a los desarrolladores a verificar el comportamiento de la aplicación de forma manual y propensa a errores.

## La Solución Mediante JavaScript Modular, SASS y BEM
Para mitigar este problema, el proyecto analiza y aplica de forma conjunta tres pilares de la industria:
- `JavaScript Modular (ES6+)`: Aporta capacidades de encapsulamiento reales mediante el uso de módulos de exportación e importación nativos, separando la función lógica pura de validación de los scripts encargados de manejar los eventos de la interfaz de usuario.
- `SASS & Metodología BEM (Block, Element, Modifier)`: Permite estructurar las reglas de diseño de forma limpia y modular a través de archivos parciales (`_variables.scss`, `_card.scss`). Al nombrar las clases de la interfaz como `.c-validator`, `.c-validator__input` y `.c-validator__button--success`, se garantiza que los estilos mantengan una especificidad baja, sean predecibles y 100% independientes del contexto.
- `Testing Automatizado (Vitest)`: Proporciona un entorno de ejecución de pruebas que valida instantáneamente que la función responda correctamente ante cualquier cadena de texto (insensibilidad a mayúsculas/minúsculas y verificación del orden estricto de los caracteres).

#  🛠️ Planificación
El desarrollo del proyecto se dividió en dos fases:

## Fase 1: Preparación del Entorno y Estructura Base
- `Inicialización`: Creación del proyecto base estructurado con Vite, configuración del entorno de pruebas con Vitest y preparación del repositorio Git (`main` y `dev`).
- `Maquetación Semántica`: Redacción del archivo `index.html` estructurado por completo bajo la metodología BEM para dar soporte visual al validador.
- `Arquitectura SASS y JS Base`: Creación del archivo centralizador `main.scss`, el módulo de variables y los archivos JavaScript iniciales. Los ficheros de lógica específicos se preparan para ser desarrollados de manera aislada.

## Fase 2: Implementación de Lógica y Testing
- `Desarrollo de la Lógica Modular`: Programación desde cero de la función de validación utilizando métodos nativos de strings (`.toLowerCase()`, `.includes()`) dentro de su propio módulo aislado.
- `Inyección de Pruebas Unitarias`: Creación e implementación del archivo de tests con Vitest para asegurar el cumplimiento estricto de los requerimientos de aceptación del algoritmo.
- `Conexión con la Interfaz`: Vinculación del módulo lógico con los eventos del DOM mediante el uso recomendado de `addEventListener`.

#  💻 Tecnologías Utilizadas
- `JavaScript (ES6+)`: Como lenguaje principal para añadir modularidad, control de eventos y la lógica del algoritmo de búsqueda.
- `Vitest`: Framework de testing de última generación para realizar las pruebas unitarias automatizadas del requerimiento de forma ultra rápida.
- `SASS`: Como preprocesador para estructurar de forma modular, limpia y escalable los estilos de la interfaz de usuario.
- `Vite`: Herramienta de construcción (build tool) que proporciona un servidor de desarrollo rápido y automatiza la compilación de SASS y la ejecución de módulos en tiempo real.
- `HTML5`: Para la estructuración semántica, accesible y ordenada del componente validador.
- `Git & GitHub`: Como sistemas de control de versiones y almacenamiento del repositorio, aplicando un flujo de trabajo estricto basado en Feature Branches.

# 🧮 Explicación del Algoritmo Prototipo

Para cumplir con la detección de la palabra exacta "English", de manera insensible a mayúsculas/minúsculas y respetando el orden de sus letras, se diseñó e implementó un algoritmo basado en tres subprocesos secuenciales directos:

1. **Control de Tipos**: El algoritmo recibe el parámetro y valida de forma inmediata que el dato sea una cadena de texto (`string`). Si recibe un tipo de dato erróneo (como un número, un objeto o un valor nulo), aborta la ejecución devolviendo `false` para evitar excepciones en el motor de JavaScript.
2. **Normalización de Caracteres**: Para anular la diferencia entre mayúsculas y minúsculas (haciendo que valide igual tanto "english", "ENGLISH", como "eNgLiSh"), la cadena de texto de entrada se transforma por completo a letras minúsculas utilizando el método nativo `.toLowerCase()`.
3. **Búsqueda Indexada de Patrón Secuencial**: Con el texto normalizado, se ejecuta el método primitivo `.includes('english')`. Este método analiza el arreglo de caracteres interno de la variable buscando el patrón exacto. Al buscar la palabra compacta como cadena única, se garantiza matemáticamente el orden estricto de las letras, descartando combinaciones desordenadas. El resultado directo de esta evaluación de tipo `Boolean` (`true` o `false`) es retornado como respuesta final del módulo lógico.


# 📅Planificación de Commits
- `docs`: create project documentation and planning in readme
- `feat`: create monorepo structure and move the readme file
- `chore`: configure package json scripts and set ecma modules type
- `feat`: build project structure and implement semantic html
- `style`: implement modular sass architecture and styles
- `feat`: link main scss bundle and fix style import paths for proper rendering"