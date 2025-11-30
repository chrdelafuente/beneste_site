# 🌟 Benester - Clínica Estética Premium

Sitio web moderno y elegante para la clínica estética Benester.

## 📁 Estructura del Proyecto

```
sitio/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos personalizados (reutilizable)
├── js/
│   └── main.js         # JavaScript personalizado (reutilizable)
├── images/             # Imágenes del sitio
│   ├── hero-bg.jpg     # Imagen de fondo del hero
│   ├── gallery-*.jpg   # Imágenes de la galería (6 imágenes)
│   ├── team-*.jpg      # Fotos del equipo (4 imágenes)
│   └── client-*.jpg    # Fotos de clientes (3 imágenes)
└── README.md           # Este archivo
```

## 🎨 Características

- ✅ **Diseño Moderno y Premium**: Colores dorados elegantes con gradientes sofisticados
- ✅ **Totalmente Responsive**: Se adapta perfectamente a móviles, tablets y desktop
- ✅ **Bootstrap 5**: Framework CSS moderno y mantenible
- ✅ **Animaciones Suaves**: Efectos visuales con AOS (Animate On Scroll)
- ✅ **Formulario de Contacto**: Con validación y notificaciones
- ✅ **Galería Interactiva**: Con lightbox para ver imágenes en grande
- ✅ **SEO Optimizado**: Meta tags y estructura semántica
- ✅ **Botón de WhatsApp**: Flotante para contacto rápido
- ✅ **Scroll Suave**: Navegación fluida entre secciones

## 🖼️ Imágenes Necesarias

Para completar el sitio, necesitas agregar las siguientes imágenes en la carpeta `images/`:

### Equipo (4 fotos profesionales):
- `team-1.jpg` - Directora Médica (Dra. María González)
- `team-2.jpg` - Especialista en Dermatología (Dra. Laura Martínez)
- `team-3.jpg` - Cosmetóloga (Lic. Ana Rodríguez)
- `team-4.jpg` - Especialista en Tratamientos Corporales (Lic. Carmen López)

**Recomendaciones:**
- Tamaño: 400x500px (vertical)
- Formato: JPG
- Fondo profesional (preferiblemente uniforme o de la clínica)
- Vestimenta profesional (bata blanca o uniforme de la clínica)

### Clientes/Testimonios (3 fotos):
- `client-1.jpg` - Cliente Sofía Ramírez
- `client-2.jpg` - Cliente Valentina Torres
- `client-3.jpg` - Cliente Isabella Morales

**Recomendaciones:**
- Tamaño: 100x100px (cuadrado)
- Formato: JPG
- Fotos tipo headshot (rostro)
- Expresión feliz y natural

## 🔧 Personalización Fácil

### Cambiar Colores
Edita las variables CSS en `css/styles.css` (líneas 1-35):

```css
:root {
    --primary-color: #d4af37;      /* Color dorado principal */
    --primary-dark: #b8941f;       /* Dorado oscuro */
    --primary-light: #e6c968;      /* Dorado claro */
    --secondary-color: #2c3e50;    /* Color secundario */
}
```

### Cambiar Textos
Edita directamente `index.html` - todos los textos están en español y son fáciles de identificar.

### Cambiar Información de Contacto
Busca en `index.html` la sección `#contacto` (línea ~450) y actualiza:
- Dirección
- Teléfonos
- Emails
- Horarios
- Enlace de WhatsApp (línea ~620)

### Cambiar el Mapa
En `index.html` línea ~540, reemplaza el `src` del iframe con el código embed de Google Maps de tu ubicación.

## 🚀 Cómo Usar

1. **Abrir el sitio**: Simplemente abre `index.html` en tu navegador
2. **Personalizar**: Edita los archivos según las instrucciones arriba
3. **Agregar imágenes**: Coloca las fotos del equipo y clientes en la carpeta `images/`
4. **Publicar**: Sube todos los archivos a tu servidor web

## 📱 Redes Sociales

Actualiza los enlaces de redes sociales en:
- **Navbar** (línea ~620): Botón de WhatsApp
- **Footer** (línea ~570): Facebook, Instagram, Twitter, LinkedIn, YouTube

Busca los enlaces `href="#"` y reemplázalos con tus URLs reales.

## 🎯 Secciones del Sitio

1. **Hero/Inicio**: Presentación impactante con estadísticas
2. **Servicios**: 6 categorías de tratamientos
3. **Galería**: Resultados antes/después
4. **Equipo**: Profesionales de la clínica
5. **Testimonios**: Opiniones de clientes
6. **Contacto**: Formulario, información y mapa

## 💡 Consejos para Mantenimiento

### Agregar un Nuevo Servicio
Copia el bloque de código de un servicio existente (líneas ~150-175) y modifica:
- Icono (busca íconos en [Bootstrap Icons](https://icons.getbootstrap.com/))
- Título
- Descripción
- Lista de características

### Agregar un Nuevo Testimonio
Copia el bloque de un testimonio existente (líneas ~420-445) y personaliza.

### Cambiar Fuentes
Las fuentes actuales son:
- **Títulos**: Playfair Display (elegante, serif)
- **Texto**: Inter (moderna, sans-serif)

Para cambiar, busca en `index.html` línea ~15 y reemplaza con otras de [Google Fonts](https://fonts.google.com/).

## 🌐 Integración con Backend

El formulario de contacto actualmente muestra notificaciones de ejemplo. Para conectarlo con un backend:

1. Abre `js/main.js`
2. Busca la función `initContactForm()` (línea ~90)
3. Descomenta y configura el código de `fetch()` (líneas ~125-135)
4. Apunta a tu endpoint de API

## 📊 Archivos Reutilizables

Los siguientes archivos están diseñados para ser reutilizados en otras páginas:

### `css/styles.css`
- Variables CSS globales
- Estilos de componentes reutilizables
- Sistema de diseño completo
- Responsive design

**Cómo reutilizar:**
```html
<link rel="stylesheet" href="css/styles.css">
```

### `js/main.js`
- Funciones de navegación
- Validación de formularios
- Animaciones
- Notificaciones

**Cómo reutilizar:**
```html
<script src="js/main.js"></script>
```

### Crear Nuevas Páginas

Para crear páginas adicionales (ej: "Sobre Nosotros", "Blog"):

1. Crea un nuevo archivo HTML (ej: `sobre-nosotros.html`)
2. Copia la estructura básica de `index.html`:
   - `<head>` completo (líneas 1-30)
   - Navbar (líneas 35-65)
   - Footer (líneas 550-620)
3. Enlaza los mismos archivos CSS y JS
4. Agrega tu contenido único en el medio

**Ejemplo:**
```html
<!DOCTYPE html>
<html lang="es">
<head>
    <!-- Copiar todo el head de index.html -->
    <title>Sobre Nosotros - Benester</title>
</head>
<body>
    <!-- Copiar navbar de index.html -->
    
    <!-- Tu contenido único aquí -->
    <section class="section-padding">
        <div class="container">
            <h1>Sobre Nosotros</h1>
            <!-- ... -->
        </div>
    </section>
    
    <!-- Copiar footer de index.html -->
    
    <!-- Copiar scripts de index.html -->
</body>
</html>
```

## 🎨 Componentes Reutilizables en CSS

El archivo `styles.css` incluye estos componentes que puedes usar en cualquier página:

- `.service-card` - Tarjetas de servicios
- `.team-card` - Tarjetas de equipo
- `.testimonial-card` - Tarjetas de testimonios
- `.contact-info-card` - Tarjetas de información
- `.gallery-item` - Items de galería
- `.btn-primary-custom` - Botón principal
- `.section-badge` - Etiquetas de sección
- `.section-title` - Títulos de sección

## ✨ Próximos Pasos Sugeridos

- [ ] Agregar fotos reales del equipo
- [ ] Agregar fotos de clientes (con permiso)
- [ ] Configurar el mapa con la ubicación real
- [ ] Actualizar información de contacto
- [ ] Conectar formulario con backend
- [ ] Agregar más fotos a la galería
- [ ] Configurar enlaces de redes sociales
- [ ] Optimizar imágenes para web
- [ ] Configurar dominio y hosting
- [ ] Agregar Google Analytics

## 📞 Soporte

Si necesitas ayuda para personalizar el sitio, revisa los comentarios en el código o contacta al desarrollador.

---

**Desarrollado con ❤️ para Benester Clínica Estética**
