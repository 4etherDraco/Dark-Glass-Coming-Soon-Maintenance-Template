AETHER DRACO | PÁGINA "EN MANTENIMIENTO" (DARK / GLASSMORPHISM)
==============================================================

¡Gracias por tu compra!
Este paquete incluye una plantilla web moderna de "Página en mantenimiento"
(coming soon) con estilo dark glassmorphism, lista para personalizar y publicar.


QUÉ INCLUYE
-----------
- Página HTML lista para usar (Index.html)
- Estilos CSS personalizados (css/style.css)
- JavaScript para contador regresivo y comportamiento del formulario (js/script.js)
- Recursos gráficos (carpeta css/imgs/)
- Archivo de referencia de paleta de colores (paletas de colores)
- Este archivo readme.txt


CARACTERÍSTICAS
---------------
- Diseño moderno en modo oscuro con efecto glassmorphism
- Totalmente responsive (móvil, tablet y escritorio)
- Contador regresivo configurable (fecha y hora)
- Botón "Notifícame" que abre un formulario de contacto
- Formulario con validación básica y contador de caracteres
- Envío del mensaje por WhatsApp (wa.me) con texto prearmado
- Cierre del formulario por botón, clic fuera o tecla Escape
- Fácil personalización de colores, textos, imágenes y enlaces
- Sin dependencias de compilación (solo HTML, CSS y JS)


VISTA RÁPIDA (CÓMO USAR)
------------------------
1. Descomprime el archivo ZIP.
2. Abre "Index.html" en tu navegador para ver la plantilla.
3. Edita los textos, enlaces, fecha y número de WhatsApp.
4. Sube toda la carpeta a tu hosting (o usa un hosting estático).

Recomendación: mantén la estructura de carpetas para que las rutas de CSS, JS e
imágenes funcionen correctamente.


CÓMO PERSONALIZAR
-----------------

1) Cambiar la fecha del contador
   Archivo: js/script.js
   Edita estas variables:
   - year
   - month  (importante: 0 = enero, 11 = diciembre)
   - day
   - hour
   - minute
   - second

2) Cambiar el número de WhatsApp
   Archivo: Index.html
   Busca esta línea dentro del script del formulario:
   const telefono = "584128995706";

   Reemplázala por tu número en formato internacional, sin "+" y sin espacios.
   Ejemplo: 5215512345678

3) Cambiar textos y marca
   Archivo: Index.html
   Puedes editar:
   - Título de la página (<title>)
   - Nombre de la marca (h1)
   - Mensaje principal (h2)
   - Texto "About us"
   - Copyright en el footer

4) Cambiar enlaces de redes sociales
   Archivo: Index.html
   Actualiza los enlaces (href) de Instagram, Facebook y X en:
   - Menú superior
   - Footer

5) Cambiar colores, fuentes e imágenes
   Archivo: css/style.css
   En :root encontrarás las variables principales:
   - --primary-color
   - --secundary-color
   - --secondary-color-glass
   - --tertiary-color
   - --quaternary-color
   - --font-color / --font-color-secundary
   - --text-font-primary / --text-font-secondary
   - --header-img / --hourglass

   Paleta de referencia incluida:
   #252525, #CFCFCF, #7D7D7D, #545454, #6A7EEF

6) Cambiar imágenes/logo
   Carpeta: css/imgs/
   Reemplaza los archivos por tus propias imágenes (puedes conservar los mismos
   nombres para evitar cambiar rutas).


ESTRUCTURA DE ARCHIVOS
----------------------
Theme-Dark/
├── Index.html
├── readme.txt
├── paletas de colores
├── css/
│   ├── style.css
│   └── imgs/
│       ├── header.jpg
│       ├── hourglass1.svg
│       ├── Logo-Principal.png
│       ├── logo-white.png
│       ├── Instagram_Glyph_White.png
│       └── Facebook_Logo_Secondary.png
└── js/
    ├── script.js
    └── animation1.js


REQUISITOS
----------
- Navegador web moderno (Chrome, Edge, Firefox, Safari)
- Editor de texto para personalizar (VS Code, Notepad++, etc.)
- No requiere instalación ni herramientas adicionales


NOTAS IMPORTANTES
-----------------
- El formulario no guarda datos en servidor: abre WhatsApp con el mensaje listo
  para enviar.
- Las fuentes se cargan desde Google Fonts (requiere conexión a internet para
  verlas correctamente).
- El archivo js/animation1.js está incluido, pero no se usa en el HTML actual.
- Antes de publicar, revisa que los enlaces de redes y el número de WhatsApp
  sean los correctos.


CRÉDITOS / LICENCIA
-------------------
Autor: Aether Draco (Peláez Yélamo, Juan David)
Copyright (c) 2026 Aether Draco. All rights reserved.

Uso permitido según los términos de la licencia de compra en la plataforma donde
adquiriste este producto (por ejemplo, Gumroad). No redistribuyas ni revendas el
paquete sin autorización.
