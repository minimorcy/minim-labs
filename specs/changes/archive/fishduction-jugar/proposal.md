# Enlace «jugar» de Fishduction

## Por qué
El resultado compartido de la Pesca del día de Fishduction termina con `https://minim-labs.app/fishduction/jugar` (cambio `add-version-web` de `juego-pesca`). Esa dirección aún no existe. Es propia para poder mudar el juego web de portal sin romper los enlaces ya compartidos.

## Qué cambia
- `public/fishduction/jugar.html`: página que redirige a la versión web (hoy `https://minim-dev.itch.io/fishduction`), con título, descripción e imagen para la vista previa del enlace en los chats. nginx la sirve en `/fishduction/jugar` por el `$uri.html` de `try_files`, sin tocar `nginx.conf`.
- `public/fishduction/jugar.png`: imagen de la vista previa (630 × 500).

## Impacto
Solo archivos estáticos nuevos. Para cambiar de portal, se edita la URL en `jugar.html`.
