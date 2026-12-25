# Portfolio GIS - Julio Cruz

Este es el repositorio del portfolio profesional de Julio Cruz, Consultor GIS y Analista de Datos Espaciales.
La web está diseñada con HTML, CSS y JavaScript (Vanilla) y está completamente optimizada para desplegarse como página estática en **GitHub Pages**.

## Novedades principales

- **Rediseño visual editorial-cartográfico**: nueva paleta en torno a **Teal Cartográfico** y **Ámbar Topográfico**, con modo claro (*Paper Atlas*) y modo oscuro (*Orbital Earth*).
- **Tipografía mejorada**: combinación de `Space Grotesk` (titulares), `Plus Jakarta Sans` (lectura) y `JetBrains Mono` (coordenadas, etiquetas y fechas).
- **Sección de Proyectos & Cartografía sobre globo 3D (Earth View)**: construida con **MapLibre GL JS v5** en proyección `globe` usando exclusivamente **ortofoto satelital** (`Esri World Imagery` + etiquetas de referencia). Los marcadores son capas WebGL GeoJSON nativas que se ocultan físicamente al girar detrás del planeta.
  - **Selector diferenciado**: alterna entre **Todos**, **Proyectos** (marcadores en teal que abren la ficha técnica completa del proyecto) y **Cartografía** (marcadores en ámbar que abren un pop-up limpio con la imagen del mapa y una breve descripción).
- **Prioridad curricular**: **Experiencia Profesional**, **Formación Académica** y **Habilidades Técnicas** aparecen justo después de Proyectos.
- **Servicios Freelance (bloque secundario)**: situado al final como sección compacta para colaboraciones puntuales (recolección de datos, salidas cartográficas, análisis espacial, automatización, bases de datos/Web GIS y teledetección).

## Estructura de Archivos

- `index.html`: estructura principal, sección de Proyectos & Cartografía sobre globo 3D, experiencia, formación, habilidades, servicios freelance secundarios y modales.
- `styles.css`: sistema visual claro/oscuro, estilos del globo 3D, tooltip hover, tarjetas y adaptación responsive.
- `script.js`: configuración centralizada del mapa (`PROJECTS_MAP_DATA`), interactividad WebGL del globo, filtros, modales, barra de progreso y utilidades de contacto.
- `/assets`: imágenes de proyectos, mapa de fondo del hero y muestras cartográficas.

## Cómo añadir o editar Proyectos y Cartografía

Abre `script.js` y edita el array `PROJECTS_MAP_DATA`:

- Para una **salida cartográfica** (solo pop-up con imagen y breve descripción):

```js
{
    id: 'carto-ejemplo',
    type: 'cartografia',
    title: 'Título de tu mapa',
    place: 'Ciudad / Región',
    coords: [-3.7038, 40.4168], // [longitud, latitud]
    zoom: 9.5,
    image: 'assets/mi_mapa.png',
    thumb: 'assets/mi_mapa.png',
    description: 'Breve descripción de la salida cartográfica.'
}
```

- Para un **proyecto** (ficha técnica completa): crea el bloque en `GEOVISOR_DATA` con `type: 'proyecto'` y añade su modal correspondiente en `index.html` con el mismo `modalId`.

## Cómo Desplegar en GitHub Pages

1. **Sube los archivos a GitHub** (`index.html`, `styles.css`, `script.js` y la carpeta `assets`) a la rama principal (`main`).
2. **Activa GitHub Pages** en **Settings > Pages > Deploy from a branch**, seleccionando la rama `main` y la carpeta `/ (root)`.
3. Guarda los cambios y espera unos minutos a que se publique la URL.

## Personalización

- **Imágenes:** reemplaza las imágenes de `/assets` manteniendo su nombre o actualizando las rutas en `index.html` y `script.js`.
- **Optimización recomendada:** `assets/project_idom.png` (6.8 MB) y `assets/hero_map.png` (5.2 MB) pueden comprimirse a WebP/JPG optimizado para acelerar aún más la carga. Asimismo, `project_masterplan.png` está codificado como JPEG y `project_viasverdes.png` como BMP con extensión `.png`; convertirlos a WebP/PNG ligero mejorará el rendimiento en móviles.
- **Colores:** modifica las variables CSS en `:root` y `[data-theme="dark"]` al inicio de `styles.css`.
- **Contacto:** revisa los enlaces de correo, teléfono, LinkedIn y WhatsApp en `index.html`.

