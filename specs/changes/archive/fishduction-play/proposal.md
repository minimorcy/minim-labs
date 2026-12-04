# Fishduction publicado en Google Play

## Por qué
Fishduction ya está en Google Play, pero aquí sigue `soon`. El enlace de cada app siempre es `https://<slug>` y no puede apuntar a la tienda.

## Qué cambia
- `AppEntry` gana un `url` opcional; `appUrl(app)` lo usa si existe y si no construye `https://<slug>`.
- La tarjeta muestra el dominio del enlace real (`play.google.com` para Fishduction).
- Fishduction pasa a `live` con el enlace de Google Play.

## Impacto
`src/data/apps.ts`, `src/components/AppCard.astro` y `src/pages/projects.json.ts`. El feed sigue con el mismo formato; solo cambia el `url` de Fishduction.
