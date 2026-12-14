# Sitio Web Estático — Luz y Vida (Servicios de Enfermería)

Proyecto web estático construido bajo el estándar **Agency Static Web Builder** para **Luz y Vida** (Bogotá, Colombia).

## 1. Estructura de archivos

```text
luz-y-vida/
├── index.html          # Estructura semántica, SEO local, Schema.org y secciones
├── robots.txt          # Configuración de rastreo para buscadores
├── sitemap.xml         # Mapa del sitio (pendiente dominio definitivo)
├── README.md           # Guía de mantenimiento y pendientes
├── assets/
│   ├── icons/
│   │   └── favicon.svg # Ícono institucional del navegador
│   └── images/
│       ├── foto1-equipo.svg
│       ├── foto2-medicamentos.svg
│       ├── foto3-cuidado-salon.svg
│       └── foto4-presion-arterial.svg
├── css/
│   └── styles.css      # Tokens de color/tipografía, diseño responsive y accesibilidad
└── js/
    ├── config.js       # Datos globales de contacto, enlaces y Google Analytics 4
    ├── content.js      # Listado de servicios, bloques de Nosotros y testimonios
    └── main.js         # Menú móvil, renderizado dinámico y eventos de medición
```

## 2. Cómo actualizar los elementos más comunes

1. **Cambiar teléfono, WhatsApp, correo, dirección o redes:**
   Editar `js/config.js` (y actualizar los enlaces de respaldo en `index.html` si cambia el número).
2. **Agregar, editar o quitar servicios:**
   Editar el arreglo `services` en `js/content.js`.
3. **Completar Misión, Visión, Objetivos y Experiencia:**
   Editar el arreglo `aboutBlocks` en `js/content.js` y cambiar `pending: true` a `pending: false`.
4. **Agregar testimonios reales:**
   Agregar objetos en el arreglo `testimonials` en `js/content.js`. La sección `#testimonios` y su enlace en el menú se mostrarán automáticamente.
5. **Reemplazar fotografías reales (`foto1` a `foto4`):**
   Convertir y optimizar las imágenes reales (idealmente `.webp` o `.jpg` comprimido), guardarlas en `assets/images/` y actualizar las rutas en `index.html` y `js/content.js`.
6. **Activar Google Analytics 4 (GA4):**
   En `js/config.js`, cambiar `analytics.enabled` a `true` e ingresar el ID real en `analytics.measurementId` (`G-XXXXXXXXXX`).

## 3. Pendientes por confirmar con el cliente

- **Textos institucionales:** Redacción real de Misión, Visión, Objetivos y Experiencia.
- **Testimonios:** Reseñas verificadas de pacientes o familiares (se ocultó la sección mientras no existan datos reales).
- **Fotografías reales:** Archivos `foto1`, `foto2`, `foto3` y `foto4` listados en la ficha (actualmente se incluyen marcadores SVG con sus rutas asignadas).
- **Dominio definitivo:** Confirmar URL de producción para activar `<link rel="canonical">` en `index.html`, `robots.txt` y `sitemap.xml`.
- **Google Analytics 4 y Search Console:** Requieren creación/acceso a las cuentas del cliente para activar medición e indexación.

## 4. Alcance del producto

Sitio web estático informativo con contacto directo por WhatsApp, llamada, correo y Google Maps. No incluye panel administrativo, base de datos, reservas en tiempo real, carrito ni pagos en línea.
