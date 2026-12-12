# Dark Glass — Coming Soon / Maintenance Template

[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-6a7eef?style=for-the-badge&logo=github)](https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

Plantilla responsive de mantenimiento y lanzamiento construida con HTML, CSS y JavaScript puro. Presenta una interfaz oscura con efecto glassmorphism, contador regresivo animado, navegación a redes sociales y formulario de contacto configurable.

**Demo:** https://4etherdraco.github.io/Dark-Glass-Coming-Soon-Maintenance-Template/

## Características

- Interfaz oscura con efecto glassmorphism.
- Cuenta regresiva hasta una fecha y hora configurables.
- Diseño responsive para escritorio, tablet y dispositivos móviles.
- Icono de reloj de arena animado mediante CSS.
- Formulario modal accesible con contador de 1000 caracteres.
- Validación de nombre y mensaje.
- Contacto por correo electrónico mediante `mailto:`.
- Integración opcional con WhatsApp mediante `wa.me`.
- Redes sociales configurables en la cabecera y el pie de página.
- Sin dependencias, frameworks ni proceso de compilación.
- Compatible con navegadores modernos.

## Vista previa

Abre [`index.html`](./index.html) directamente o publica la carpeta completa con GitHub Pages.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura y contenido semántico |
| CSS3 | Variables de tema, diseño, animaciones y responsive |
| JavaScript | Temporizador, modal y envío de contacto |
| Google Fonts | Fuentes Inter, Pixelify Sans y Press Start 2P |
| Google Tag Manager | Analítica opcional |

## Estructura del proyecto

```text
.
├── index.html          # Página principal y contenido visible
├── css/
│   ├── style.css       # Tema, layout, modal y media queries
│   └── imgs/
│       ├── Facebook_Logo_Secondary.png
│       ├── header.jpg
│       ├── hourglass1.svg
│       ├── Instagram_Glyph_White.png
│       ├── Logo-Principal.png
│       └── logo-white.png
└── js/
    ├── script.js       # Contador regresivo y comportamiento de la página
    ├── form.js         # Apertura, cierre y validación del modal
    ├── mail.js         # Envío de mensajes por correo electrónico
    └── whatsapp.js     # Integración alternativa por WhatsApp
```

Los scripts activos están cargados desde `index.html`. Actualmente se utilizan `script.js`, `form.js` y `mail.js`.

## Inicio rápido

No se requiere instalar paquetes ni ejecutar un servidor de compilación.

### Vista previa local

```bash
python3 -m http.server 8000
```

Después abre http://localhost:8000/.

También puedes abrir `index.html` directamente desde tu navegador.

### Con Visual Studio Code

1. Instala la extensión **Live Server**.
2. Abre el proyecto.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

## Personalización

### 1. Fecha de lanzamiento

Edita las variables de `js/script.js`:

```javascript
const year = 2027;
const month = 0; // 0 = enero, 11 = diciembre
const day = 1;
const hour = 0;
const minute = 0;
const second = 0;
```

`new Date(year, month, day, hour, minute, second)` crea la fecha con la zona horaria local del navegador. Cuando la fecha se alcanza, el temporizador termina y deja de actualizar los valores visibles.

### 2. Método de contacto

La opción activa es el correo electrónico. En `js/mail.js`, modifica:

```javascript
const website = "https://tu-dominio.com/";
const to = "tu-correo@ejemplo.com";
```

Al enviar el formulario, el navegador abre el cliente de correo configurado con el asunto y el mensaje prellenados.

#### Usar WhatsApp

El proyecto incluye `js/whatsapp.js` como opción alternativa. Sustituye la carga de `js/mail.js` por `js/whatsapp.js` en `index.html`:

```html
<script src="./js/script.js" defer></script>
<script src="./js/form.js" defer></script>
<!-- <script src="./js/mail.js" defer></script> -->
<script src="./js/whatsapp.js" defer></script>
```

En `js/whatsapp.js`, reemplaza el número y la URL del sitio:

```javascript
const telefono = "584128496132";
const website = "https://tu-dominio.com/";
```

El número debe contener el código internacional seguido del número local, sin `+`, espacios ni guiones. Por ejemplo, `+58 412 849 6132` se escribe como `584128496132`.

No cargues `mail.js` y `whatsapp.js` al mismo tiempo, porque ambos agregan manejadores de envío al mismo formulario.

### 3. Identidad visual

Los principales colores y recursos se encuentran en `:root` dentro de `css/style.css`:

```css
:root {
  --primary-color: #0f172a;
  --primary-color-glass: rgb(15, 23, 42, 0.20);
  --secundary-color: rgba(23, 29, 68, 0.7);
  --secondary-color-glass: rgb(106, 126, 239, 0.3);
  --tertiary-color: #CFCFCF;
  --quaternary-color: #545454;

  --font-color: #ffffff;
  --font-color-secundary: #CFCFCF;

  --header-img: url("./imgs/header.jpg");
  --hourglass: url("./imgs/hourglass1.svg");
}
```

Para cambiar el fondo o el icono, reemplaza los archivos dentro de `css/imgs/` o modifica las variables anteriores.

### 4. Textos, logo y redes sociales

Actualiza estos elementos en `index.html`:

- `<title>` y la etiqueta `<link rel="icon">`.
- El nombre `Aether Draco` y la frase `This page is being updated`.
- El logo `css/imgs/Logo-Principal.png`.
- Los enlaces de Instagram, Facebook y X.
- Los títulos y textos del modal de contacto.
- El bloque `#Nosotros` y el aviso `#copy`.
- El número de teléfono y las cuentas sociales reales.

### 5. Tipografía

Las fuentes están cargadas desde Google Fonts en el `<head>` de `index.html`. Si cambias las fuentes, actualiza tanto el enlace CSS como las variables:

```css
--text-font-primary: "Inter", sans-serif;
--text-font-secondary: "TuFuente", sans-serif;
```

## Despliegue

### GitHub Pages

1. Ve a **Settings** del repositorio.
2. Selecciona **Pages** en la barra lateral.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`.
5. Guarda los cambios y espera a que GitHub genere la página.

La URL tendrá un formato similar a:

```text
https://USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/
```

### Hosting estático

Puedes subir `index.html`, `css/` y `js/` a cualquier hosting estático sin realizar una compilación. Conserva la estructura de carpetas y las rutas relativas.

## Rendimiento y privacidad

- El sitio no usa framework ni librerías locales.
- Las fuentes requieren conexión a Google Fonts.
- El temporizador se ejecuta completamente en el navegador.
- Los formularios pueden abrir un servicio externo (`mailto:` o WhatsApp).
- El proyecto incluye una carga de Google Tag Manager en `index.html`. Sustituye o elimina el contenedor si no vas a usar analítica.

La plantilla contiene también una prueba de formulario de Web3Forms dentro de `index.html`. Si no vas a utilizarlo, elimina ese bloque junto con su `access_key` para evitar interfaces duplicadas o datos enviados a un servicio que no hayas configurado.

## Accesibilidad

El modal incluye:

- Etiquetas asociadas a los campos.
- Estado `aria-hidden`.
- Cierre con la tecla `Escape`.
- Mensajes con `role="status"` y `aria-live="polite"`.
- Indicadores visuales de enfoque.
- Límites de longitud en nombre y mensaje.

## Compatibilidad

Diseñado para Chrome, Edge, Firefox, Safari y Opera en sus versiones modernas.

La navegación responsive utiliza CSS moderno, por lo que se recomienda usar versiones actuales de los navegadores.

## Solución de problemas

### El contador no aparece

Comprueba que `js/script.js` se carga después de `index.html` y que los elementos con los IDs `days`, `hours`, `minutes` y `seconds` existen.

### El formulario no abre

Verifica que `js/form.js` está cargado y que no existen errores en la consola del navegador. Solo debe cargarse un servicio de envío activo.

### El correo no se abre

El navegador necesita que haya una aplicación de correo configurada como cliente predeterminado. Algunos navegadores de escritorio bloquean nuevas ventanas si el usuario no inicia la acción directamente.

### WhatsApp no abre

Comprueba que el número no incluye símbolos, espacios o guiones y que solo `whatsapp.js` está activo para el envío.

## Autor

**Aether Draco**  
Peláez Yélamo, Juan David

## Licencia

Copyright (c) 2026 Aether Draco. Todos los derechos reservados.

Este proyecto no incluye un archivo de licencia abierto. Consulta los permisos asociados a tu compra o distribución antes de reutilizarlo o redistribuirlo.