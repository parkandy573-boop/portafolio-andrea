# Portafolio profesional de Andrea

Portafolio web estático para presentar proyectos de informática, habilidades técnicas y trayectoria académica en español. El diseño usa una arquitectura de una sola página, navegación por secciones, tarjetas de proyecto y un caso de estudio accesible para OrganizaIA.

## Vista previa

![Vista de escritorio del portafolio](assets/img/portfolio-preview.webp)

![Vista móvil del portafolio](assets/img/portfolio-mobile.webp)

Las imágenes de los proyectos son ilustraciones creadas para explicar los proyectos; no representan capturas reales ni demos desplegadas.

## Tecnologías

- HTML semántico
- CSS responsivo con enfoque mobile-first
- JavaScript vanilla para navegación, modal y validación del formulario
- SVG optimizados para previews e icono
- PDF del CV incluido en `docs/`

## Secciones

- Presentación y descarga del CV
- Sobre mí
- OrganizaIA, robótica y Aurevon
- Habilidades por categoría
- Trayectoria académica e institucional
- Formulario de contacto

## Ejecutar localmente

Abre `index.html` en un navegador. Para alojarlo, publica esta carpeta como repositorio estático en GitHub Pages, Vercel o Netlify.

## Configurar antes de publicar

Edita `js/config.js` y agrega únicamente los enlaces y el correo profesional que Andrea decida hacer públicos:

```js
window.PORTFOLIO_CONFIG = {
  contactEmail: "",
  githubUrl: "",
  linkedinUrl: ""
};
```

El formulario valida nombre, correo y mensaje en el navegador. Cuando se configure `contactEmail`, prepara un borrador `mailto:` en la aplicación de correo del visitante; no almacena ni envía datos a un servidor.

Los botones de GitHub y LinkedIn permanecen como pendientes hasta agregar perfiles reales. No se inventaron enlaces, métricas ni repositorios. Las demos de OrganizaIA y Aurevon no se publican porque todavía no hay URLs públicas confirmadas.

## Privacidad y contenido

La portada muestra solo el nombre Andrea y la ubicación general Irapuato, Guanajuato. Omite fecha de nacimiento, dirección, información familiar, teléfono y correo. El PDF público del CV también muestra solo el nombre de pila. Revisa estos datos y los enlaces antes de hacer público el repositorio.

El tercer proyecto está descrito como plataforma web de restaurantes y proveedores con base en la información compartida. No se afirma una integración de pagos, entregas o métricas que no hayan sido proporcionadas.

## Publicación e historial

El sitio puede publicarse con GitHub Pages desde la raíz del repositorio o con Vercel/Netlify como sitio estático. Mantén commits pequeños por etapas (estructura, contenido, estilos responsivos, interacciones y documentación) para que el historial refleje el desarrollo real; no fabriques commits retroactivos.


