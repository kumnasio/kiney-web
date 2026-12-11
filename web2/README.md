# web2 — la nueva web de kiney

Vue 3 + Vite + vue-router. Diseño en `DESIGN.md`.

```sh
cd web2
npm install
npm run dev       # http://localhost:5173
npm run build     # genera web2/dist
```

## Páginas
- `/` portada: vídeo, setup interactivo, vídeos más vistos, favoritos, banda para marcas y comunidad.
- `/setup` foto interactiva, el PC, periféricos y recomendaciones con filtros.
- `/colabora` cifras del canal, público y formulario para marcas.

## Datos
- Productos: `public/data/setup.csv` y `public/data/recomendaciones.csv` (salen de la hoja de Google).
  Columnas explicadas en `src/data/fuentes.js`. Sin precios: solo "Ver en Amazon".
- Foto del setup y posición de los puntos: `FOTO_SETUP` en `src/data/fuentes.js` + columnas `x,y`.
- Cifras, redes y vídeos destacados: `src/data/canal.js`.

## Formulario de /colabora
Usa Web3Forms (gratis, sin servidor). Crea la clave en https://web3forms.com con
kiney.contact@gmail.com y ponla en Vercel como variable `VITE_WEB3FORMS_KEY` (en local, en
`web2/.env.local`). Sin clave, el botón abre el correo del visitante con el mensaje ya escrito.

## Vercel
Proyecto nuevo apuntando a este repo con **Root Directory = `web2`** (Vite se detecta solo).
`vercel.json` hace que /setup y /colabora funcionen al recargar.
