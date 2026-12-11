// Movimiento al hacer scroll: smooth-scroll con Lenis (solo ordenador con ratón o trackpad)
// y entradas/parallax con GSAP ScrollTrigger. Con "reducir movimiento" no se activa nada.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Lo que mide el navbar flotante: los anclajes se quedan por debajo
export const OFFSET_NAVBAR = 112

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
const movimientoReducido = () => mq('(prefers-reduced-motion: reduce)')
// Solo con puntero fino (ratón/trackpad): en móvil el scroll nativo ya es suave y mejor
const esEscritorio = () => mq('(hover: hover) and (pointer: fine)')

let lenis = null

export function iniciarSmoothScroll() {
    if (lenis || movimientoReducido() || !esEscritorio()) return null

    lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out, como las webs "GSAP"
        wheelMultiplier: 1,
        smoothWheel: true,
        anchors: true, // el hueco del navbar ya lo da scroll-margin-top en style.css
        autoRaf: false
    })

    // Un solo reloj para Lenis y GSAP: el parallax va pegado al scroll suave
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return lenis
}

export const getLenis = () => lenis
export const pararScroll = () => lenis?.stop()
export const reanudarScroll = () => lenis?.start()

// Scroll programático (router): usa Lenis si está activo; si no, el nativo
export function scrollA(destino, { inmediato = false } = {}) {
    if (lenis) {
        lenis.resize() // la página puede haber crecido (datos de la hoja recién cargados)
        lenis.scrollTo(destino, { immediate: inmediato })
        return true
    }
    return false
}

/* ---------- v-reveal: aparece al entrar en pantalla ----------
   Los elementos que entran en el mismo fotograma salen escalonados (como ScrollTrigger.batch). */
let cola = []
let pendiente = false

function vaciarCola() {
    const lote = cola
    cola = []
    pendiente = false
    gsap.to(lote, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        clearProps: 'transform,opacity,visibility' // devuelve el control al CSS (hovers)
    })
}

export const vReveal = {
    mounted(el) {
        if (movimientoReducido()) return
        gsap.set(el, { autoAlpha: 0, y: 36 })
        el._reveal = ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => {
                cola.push(el)
                if (!pendiente) {
                    pendiente = true
                    requestAnimationFrame(vaciarCola)
                }
            }
        })
    },
    unmounted(el) {
        el._reveal?.kill()
        gsap.killTweensOf(el)
    }
}

/* ---------- Parallax del hero (solo escritorio) ---------- */
export function parallaxHero(frame) {
    if (!frame || movimientoReducido() || !esEscritorio()) return () => {}

    const ctx = gsap.context(() => {
        const st = { trigger: frame, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-media', { yPercent: 14, scale: 1.08, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-bottom', { yPercent: -18, autoAlpha: 0.15, ease: 'none', scrollTrigger: st })
    }, frame)

    return () => ctx.revert()
}

// Tras cambiar de página o cargar datos, recalcular posiciones
export const refrescarScroll = () => ScrollTrigger.refresh()
