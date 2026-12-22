# Tareas

- [x] 1 [mecánica] `public/fishduction/jugar.html` con la redirección a itch.io y las etiquetas de vista previa; `jugar.png`
- [x] 2 [mecánica] `astro build` sin errores y `dist/fishduction/jugar.html` presente

## Incidencias
- sin delegar: una página estática, delegarla cuesta más que hacerla
- Sin comprobar en producción: que nginx sirve `/fishduction/jugar` sin barra final (regla `$uri.html` de `nginx.conf`). No hay Docker en este equipo para probarlo antes de desplegar.
