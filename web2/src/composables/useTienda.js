import { ref, watch } from 'vue'

// Qué Amazon enseñar: España (amazon.es) o LatAm (columna enlace_latam).
// Se adivina por la zona horaria del navegador y el visitante puede cambiarlo.
const CLAVE = 'kiney:tienda'

function adivinar() {
    try {
        const guardada = localStorage.getItem(CLAVE)
        if (guardada === 'es' || guardada === 'latam') return guardada
    } catch { /* modo privado */ }
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    return zona.startsWith('America/') ? 'latam' : 'es'
}

const tienda = ref(adivinar())
watch(tienda, (t) => { try { localStorage.setItem(CLAVE, t) } catch { /* nada */ } })

export function useTienda() {
    /** Enlace correcto para un producto: el de LatAm si existe y toca, si no el de España. */
    const enlace = (p) => (tienda.value === 'latam' && p.enlace_latam) || p.enlace

    /** Solo vale la pena mostrar el selector si algún producto tiene enlace LatAm. */
    const hayLatam = (lista) => lista.some((p) => p.enlace_latam)

    return { tienda, enlace, hayLatam }
}

/** Un enlace válido de afiliado (descarta los huecos de ejemplo). */
export const enlaceValido = (url) => /^https?:\/\//.test(url ?? '')
