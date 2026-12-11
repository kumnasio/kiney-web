// ─────────────────────────────────────────────────────────────────────────────
//  De dónde saca la web los productos.
//
//  Pega aquí el enlace CSV de cada pestaña publicada de tu Google Sheets
//  (Archivo → Compartir → Publicar en la web → pestaña → "Valores separados por comas (.csv)").
//  Mientras un enlace esté vacío, la web usa la copia local de web2/public/data/.
//
//  Columnas de setup.csv:
//    seccion (pc | perifericos) · tipo · modelo · por_que (tu frase, opcional) · imagen
//    enlace (amazon.es) · enlace_latam (Amazon México o .com, opcional)
//    x · y (dónde está en la foto del setup, en % desde arriba a la izquierda; vacío = sin punto)
//    visible (no = oculto)
//  Varias filas con el mismo x,y comparten un punto (p. ej. todas las piezas del PC).
//
//  Columnas de recomendaciones.csv:
//    categoria · nombre · por_que · imagen · enlace · enlace_latam · destacado (sí = sale en portada) · visible
// ─────────────────────────────────────────────────────────────────────────────

export const FUENTES = {
    setup: { sheet: '', local: '/data/setup.csv' },
    recomendaciones: { sheet: '', local: '/data/recomendaciones.csv' }
}

// Foto del setup sobre la que van los puntos. Cuando tengas tus fotos,
// ponlas en web2/public/setup/ y cambia esta ruta (y los x,y de la hoja).
export const FOTO_SETUP = {
    src: '/video/hero-poster.jpg',
    ancho: 1920,
    alto: 1080,
    alt: 'El escritorio de kiney: monitor, micrófono en brazo, teclado, ratón y auriculares, con luz morada y ámbar.'
}
