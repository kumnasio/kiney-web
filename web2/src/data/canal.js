// Datos del canal. Cifras sacadas de YouTube Studio (vidIQ) el 11/12/2026.
// Actualízalas de vez en cuando: las marcas miran estos números en /colabora.

export const EMAIL = 'kiney.contact@gmail.com'

export const REDES = {
    youtube: { nombre: 'YouTube', usuario: '@elkiney', url: 'https://www.youtube.com/@elkiney?sub_confirmation=1' },
    tiktok: { nombre: 'TikTok', usuario: '@k1ney', url: 'https://www.tiktok.com/@k1ney' },
    discord: { nombre: 'Discord', usuario: 'Comunidad', url: 'https://discord.gg/qhyuPM7cN' }
}

export const CIFRAS = {
    suscriptores: 3780,
    visitasTotales: 6003409,
    videos: 62,
    visitas90d: 62983,
    mejorVideo: 114612,
    fecha: '2026-12-11'
}

// Público (últimos 90 días)
export const PUBLICO = {
    hombres: 94,
    edad18a34: 81,
    edades: [
        { rango: '13–17', pct: 3 },
        { rango: '18–24', pct: 26 },
        { rango: '25–34', pct: 56 },
        { rango: '35–44', pct: 11 },
        { rango: '45+', pct: 4 }
    ],
    paises: [
        { codigo: 'MX', nombre: 'México', pct: 18 },
        { codigo: 'AR', nombre: 'Argentina', pct: 15 },
        { codigo: 'ES', nombre: 'España', pct: 15 },
        { codigo: 'PE', nombre: 'Perú', pct: 8 },
        { codigo: 'CO', nombre: 'Colombia', pct: 7 },
        { codigo: 'CL', nombre: 'Chile', pct: 6 }
    ]
}

// Vídeos destacados (los más vistos). La miniatura sale sola del id.
export const VIDEOS = [
    { id: 'd_1uiaGpzuk', titulo: '¿Se puede jugar en un MacBook?', visitas: 114612, duracion: '6:15' },
    { id: 'otJEpK968-w', titulo: 'Este Mousepad se siente como Aimbot', visitas: 32765, duracion: '7:29' },
    { id: '3pPK_a4HpJg', titulo: 'La cruel verdad del 4K', visitas: 12359, duracion: '7:37' },
    { id: 'sLPhcCOR_q0', titulo: '¿8GB de RAM ya no son suficientes para jugar en 2026?', visitas: 4502, duracion: '8:31' }
]

const compacto = new Intl.NumberFormat('es-ES', { notation: 'compact', maximumFractionDigits: 1 })
export const fmt = (n) => compacto.format(n)
