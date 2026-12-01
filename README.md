# NELSON.OS — Portafolio de Nelson Godínez

Portafolio personal con estilo de escritorio retro de los 90.

## Cómo abrirlo
Doble clic en `index.html`. Con internet carga las fuentes retro (VT323 y Silkscreen de Google Fonts); sin internet usa una fuente monoespaciada.

## Estructura
- `index.html` — estructura de la página: escritorio, ventanas, barra de tareas y decoración del fondo (dibujos SVG pixel art).
- `css/estilos.css` — todo el diseño: colores, ventanas estilo retro, animaciones y versión para celular.
- `img/` — capturas de los proyectos (`power-gym/`, `auditoria/`, `hotel-san-carlos/`).
- `video/` — video de demostración de Consultas Complejas. Los datos personales están pixelados.
- `js/app.js` — lógica: lista de proyectos, certificaciones y habilidades; abrir, arrastrar, minimizar y cerrar ventanas; menú Inicio; reloj; pantalla de arranque y protector de pantalla.

## Editar contenido
Los proyectos, certificaciones y habilidades están al inicio de `js/app.js`, en los arreglos `PROJECTS`, `CERTS` y `SKILLS`. Para agregar un proyecto, copia un bloque `{ ... }` y cambia sus datos. Para agregar capturas a un proyecto, pon las imágenes en `img/` y agrégalas en su lista `shots` como `['img/carpeta/archivo.jpg','Descripción']`. Para un video, pon el link de YouTube en `video`.

## Tecnologías
HTML5, CSS3 y JavaScript sin frameworks ni librerías. Los íconos y decoraciones son SVG dibujados a mano en el código.
