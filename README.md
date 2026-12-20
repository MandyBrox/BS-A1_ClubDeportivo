# El Ateniense – Centro Deportivo Multifunción

## 1. Descripción del proyecto

El Ateniense es una página web desarrollada como proyecto para Diseño de interfaces web utilizando Angular y Bootstrap. Representa un centro deportivo multifunción que ofrece diferentes actividades deportivas y dirigidas para sus usuarios.

La web está diseñada como una página única (*Single Page*), con diferentes secciones a las que se puede acceder mediante el menú de navegación.

El objetivo es presentar el centro, mostrar las actividades disponibles, consultar los horarios, conocer al equipo de monitores y facilitar los datos de contacto.

## 2. Tecnologías utilizadas

- **Angular:** framework utilizado para desarrollar la aplicación.
- **TypeScript:** lenguaje utilizado para la lógica de los componentes.
- **HTML5:** estructura y contenido de la página.
- **CSS3:** estilos y personalización visual.
- **Bootstrap 5:** diseño adaptable (*responsive*), distribución de elementos y componentes de navegación.

## 3. Instalación y ejecución

### Requisitos previos

- Node.js.
- npm (Node Package Manager).
- Angular CLI.

### Instalación

Clonar o descargar el repositorio y acceder a la carpeta del proyecto:

```bash
cd BS-A1_ClubDeportivo
```

Instalar las dependencias necesarias:

```bash
npm install
```

### Ejecución

Iniciar el servidor de desarrollo de Angular:

```bash
ng serve
```

Abrir el navegador y acceder a:

http://localhost:4200/

La aplicación se actualizará automáticamente cuando se realicen cambios en los archivos del proyecto.

## 4. Estructura de componentes

La aplicación está organizada mediante componentes independientes para facilitar la reutilización del código y la separación de responsabilidades.

### Componentes principales

- **App:** componente raíz que organiza y contiene los diferentes componentes de la aplicación.
- **Navbar:** menú de navegación principal. Incluye enlaces a las distintas secciones y un desplegable con las actividades deportivas.
- **Hero:** sección inicial de presentación del centro deportivo, con el nombre, una breve identificación del centro y un botón de acceso al contacto.
- **Actividades:** muestra el listado de actividades disponibles mediante la generación dinámica de tarjetas.
- **Horarios:** presenta la planificación semanal de las actividades del centro.
- **Equipo:** muestra el equipo de monitores del centro.
- **Footer:** pie de página con los datos de contacto, horario de apertura y redes sociales.
- **Copyright:** pequeña sección al final para incluir una línea de copyright.

### Componentes secundarios

- **Actividad:** representa cada tarjeta individual de una actividad deportiva.
- **Monitor:** representa cada tarjeta individual de un monitor.

Los componentes Actividades y Equipo utilizan los componentes secundarios Actividad y Monitor, respectivamente, para mostrar sus elementos.

### Organización y comunicación

Se utilizan las herramientas propias de Angular para organizar y mostrar la información:

- `@for`: permite recorrer los arrays de actividades y monitores y generar sus correspondientes tarjetas.
- `@if`: permite mostrar contenido de forma condicional. Se ha utilizado en el componente de horarios para controlar la visualización de las actividades.
- `@Input()`: permite enviar información desde los componentes principales a los componentes secundarios, como el nombre, la especialidad y la imagen.
- Los componentes mantienen separadas la estructura HTML, los estilos CSS y la lógica TypeScript.

## 5. Recursos y autoría

El proyecto se ha desarrollado como ejercicio académico.

Se ha utilizado ChatGPT como herramienta de apoyo durante el desarrollo, especialmente para:
- Orientación en la creación y organización de componentes Angular.
- Propuestas y revisión de fragmentos de HTML y CSS.
- Ayuda en la personalización visual y adaptación responsive.
- Resolución de errores y explicación del funcionamiento del código.

Los fragmentos de código generados con asistencia de IA han sido revisados, adaptados e integrados en el proyecto. Su funcionamiento y estructura han sido trabajados durante el desarrollo.

También se ha utilizado la documentación oficial de Angular como referencia para la instalación y ejecución del proyecto.


