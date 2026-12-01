# 🎁 Amanda Calendar

Calendario de adviento digital para Amanda: 24 regalitos que se abren solos, uno cada día del 1 al 24 de diciembre (a las 00:00 en la hora de su teléfono).

Cada puerta puede ser una **carta**, una **foto**, una **nota de voz**, una **canción** (Spotify/YouTube o mp3), un **video**, un **vale** o un **plan sorpresa**. El 24 es *el gran día*, y al final se puede guardar todo como **PDF de recuerdo**.

## Enlaces

| Para qué | Enlace |
|---|---|
| El calendario (el que le mandas a ella) | `https://<usuario>.github.io/amanda-calendar/` |
| Vista previa con todas las puertas abiertas (solo para ti) | `…/amanda-calendar/?vista=todo` |
| Simular un día concreto | `…/amanda-calendar/?hoy=2026-12-10` |
| Editor para rellenar los días | `…/amanda-calendar/editor.html` |
| Recuerdo en PDF | `…/amanda-calendar/recuerdo.html` |

## Cómo rellenar los días

1. Abre `editor.html`, rellena cada día y toca **Descargar dias.js**.
2. En GitHub: entra a la carpeta `data/` → **Add file → Upload files** → sube el `dias.js` (reemplaza el anterior) → **Commit**.
3. Fotos, audios y videos: súbelos a la carpeta `media/` con el mismo nombre que pusiste en el editor.
4. En 1–2 minutos ya está publicado.

También puedes editar `data/dias.js` directamente desde GitHub (icono del lápiz ✏️).

## Archivos

```
index.html      → el calendario
editor.html     → editor para rellenar los días
recuerdo.html   → recuerdo imprimible / PDF
data/dias.js    → el contenido de los 24 días
media/          → fotos, notas de voz, videos
assets/         → estilos y lógica
```

> Nota: el bloqueo por fecha es visual. Es un repositorio público, así que alguien muy curioso que lea el código podría ver el contenido antes de tiempo.
