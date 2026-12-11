// Movimiento de la web, todo en un sitio:
// - Smooth-scroll con Lenis (solo ordenador con ratón o trackpad; en móvil, scroll nativo).
// - Entradas al hacer scroll (v-reveal), parallax del hero y la entrada de la portada con GSAP.
// Con "reducir movimiento" no hay desplazamientos: solo fundidos.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Lo que mide el navbar flotante (igual que scroll-margin-top en style.css)
export const OFFSET_NAVBAR = 112

// Curvas: fuerte salida para entradas, entrada-salida para lo que se mueve en pantalla
export const EASE_OUT = 'expo.out'
export const EASE_IN_OUT = 'power3.inOut'

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches
export const movimientoReducido = () => mq('(prefers-reduced-motion: reduce)')
// Solo con puntero fino (ratón/trackpad): en móvil el scroll nativo ya es suave y mejor
export const esEscritorio = () => mq('(hover: hover) and (pointer: fine)')

/* =========================================================
   SMOOTH-SCROLL
========================================================= */
let lenis = null

export function iniciarSmoothScroll() {
    if (lenis || movimientoReducido() || !esEscritorio()) return null

    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out, el "tacto GSAP"
        smoothWheel: true,
        anchors: true, // el hueco del navbar lo da scroll-margin-top (style.css)
        autoRaf: false
    })

    // Un solo reloj para Lenis y GSAP: el parallax va pegado al scroll suave
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    // Las fuentes y las imágenes cambian la altura de la página después de cargar
    window.addEventListener('load', () => {
        lenis.resize()
        ScrollTrigger.refresh()
    })

    return lenis
}

export const pararScroll = () => lenis?.stop()
export const reanudarScroll = () => lenis?.start()

// Scroll programático (router): usa Lenis si está activo; si no, devuelve false
export function scrollA(destino, { inmediato = false } = {}) {
    if (!lenis) return false
    lenis.resize() // la página puede haber crecido (datos de la hoja recién cargados)
    lenis.scrollTo(destino, { immediate: inmediato })
    return true
}

export const refrescarScroll = () => {
    lenis?.resize()
    ScrollTrigger.refresh()
}

/* =========================================================
   v-reveal: aparecer al entrar en pantalla
   - v-reveal          → tarjeta: sube 40px y aparece; su imagen se asienta (zoom 1.15 → 1)
   - v-reveal:titulo   → cabecera de sección: las palabras del título suben desde una máscara,
                          el resto de la cabecera las sigue
   Lo que entra en el mismo fotograma sale escalonado, con huecos que se acortan
   (no es un metrónomo: ola, no cola).
========================================================= */
let cola = []
let pendiente = false

function vaciarCola() {
    const lote = cola
    cola = []
    pendiente = false

    // Hasta 4 pasos de escalonado; el resto llega con el último (nunca 20 × retraso)
    const amount = Math.min(0.09 * (lote.length - 1), 0.32)

    gsap.to(lote, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: EASE_OUT,
        stagger: { amount, ease: 'power2.out' },
        clearProps: 'transform,opacity,visibility' // devuelve el control al CSS (hovers)
    })

    lote.forEach((el, i) => {
        const media = el.querySelector('.thumb img, .producto-imagen img')
        if (!media) return
        gsap.fromTo(media,
            { scale: 1.15 },
            {
                scale: 1,
                duration: 1.4,
                ease: EASE_OUT,
                delay: lote.length > 1 ? (amount * i) / (lote.length - 1) : 0,
                clearProps: 'transform'
            })
    })
}

function encolar(el) {
    cola.push(el)
    if (!pendiente) {
        pendiente = true
        requestAnimationFrame(vaciarCola)
    }
}

// Parte el título en palabras con máscara (una vez; el texto es fijo)
function partirTitulo(h) {
    if (h.dataset.partido) return h.querySelectorAll('.palabra-in')
    const texto = h.textContent.trim()
    h.setAttribute('aria-label', texto)
    h.textContent = ''
    texto.split(/\s+/).forEach((palabra, i, todas) => {
        const mascara = document.createElement('span')
        mascara.className = 'palabra'
        mascara.setAttribute('aria-hidden', 'true')
        const dentro = document.createElement('span')
        dentro.className = 'palabra-in'
        dentro.textContent = palabra
        mascara.appendChild(dentro)
        h.appendChild(mascara)
        if (i < todas.length - 1) h.appendChild(document.createTextNode(' '))
    })
    h.dataset.partido = '1'
    return h.querySelectorAll('.palabra-in')
}

function revelarTitulo(el) {
    const h = el.querySelector('.display')
    const palabras = h ? partirTitulo(h) : []
    const eyebrow = el.querySelector('.eyebrow')
    const resto = [...el.children].filter((c) => c !== h && c !== eyebrow)

    // Estado inicial antes del primer pintado
    gsap.set(palabras, { yPercent: 110 })
    gsap.set(eyebrow, { autoAlpha: 0 })
    gsap.set(resto, { autoAlpha: 0, y: 18 })

    const tl = gsap.timeline({
        paused: true,
        defaults: { ease: EASE_OUT },
        onComplete: () => gsap.set([...palabras, eyebrow, ...resto].filter(Boolean), { clearProps: 'all' })
    })
    // Eyebrow: decoración, solo fundido. Título: protagonista. Entradilla y controles: soporte.
    tl.to(eyebrow, { autoAlpha: 1, duration: 0.6 }, 0)
        .to(palabras, { yPercent: 0, duration: 1.1, stagger: { amount: 0.22, ease: 'power2.out' } }, 0.05)
        .to(resto, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.28)

    return tl
}

export const vReveal = {
    mounted(el, { arg }) {
        if (movimientoReducido()) {
            // Versión suave: solo fundido, sin desplazamiento
            gsap.set(el, { autoAlpha: 0 })
            el._reveal = ScrollTrigger.create({
                trigger: el,
                start: 'top 92%',
                once: true,
                onEnter: () => gsap.to(el, { autoAlpha: 1, duration: 0.5, clearProps: 'opacity,visibility' })
            })
            return
        }

        if (arg === 'titulo') {
            const tl = revelarTitulo(el)
            el._reveal = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => tl.play() })
            el._tl = tl
            return
        }

        gsap.set(el, { autoAlpha: 0, y: 40 })
        el._reveal = ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => encolar(el) })
    },
    unmounted(el) {
        el._reveal?.kill()
        el._tl?.kill()
        gsap.killTweensOf(el)
        cola = cola.filter((x) => x !== el)
    }
}

/* =========================================================
   PORTADA: entrada coreografiada + parallax
   Protagonista: el wordmark (letras que suben desde una máscara, huecos que se acortan).
   La estrella aterriza cuando la última letra se asienta. Texto y botones, de soporte.
   La foto se asienta detrás, en el mismo tiempo que todo lo demás (una sola ola).
========================================================= */
export function entradaHero(frame) {
    if (!frame) return () => {}
    const q = gsap.utils.selector(frame)

    if (movimientoReducido()) {
        const tl = gsap.timeline()
        tl.from(q('.hero-photo'), { autoAlpha: 0, duration: 0.8 })
            .from(q('.hero-bottom'), { autoAlpha: 0, duration: 0.6 }, 0.15)
        return () => tl.kill()
    }

    const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: EASE_OUT } })
        tl.from('.hero-photo', { scale: 1.18, autoAlpha: 0, duration: 2.2, clearProps: 'transform,opacity,visibility' }, 0)
            .from('.wm-l', {
                yPercent: 108,
                rotate: 7,
                duration: 1.3,
                stagger: { amount: 0.34, ease: 'power2.out' },
                clearProps: 'transform'
            }, 0.15)
            .from('.star', {
                scale: 0.3,
                rotate: -120,
                autoAlpha: 0,
                duration: 1,
                ease: 'back.out(2.2)',
                clearProps: 'transform,opacity,visibility'
            }, 0.62)
            .from('.hero-blurb', { y: 20, autoAlpha: 0, duration: 1, clearProps: 'transform,opacity,visibility' }, 0.5)
            .from('.hero-actions > *', {
                y: 16,
                autoAlpha: 0,
                duration: 0.9,
                stagger: 0.07,
                clearProps: 'transform,opacity,visibility'
            }, 0.6)
    }, frame)

    return () => ctx.revert()
}

export function parallaxHero(frame) {
    if (!frame || movimientoReducido()) return () => {}

    const ctx = gsap.context(() => {
        const st = { trigger: frame, start: 'top top', end: 'bottom top', scrub: true }
        // La foto se queda atrás; el texto sube un poco más rápido y se apaga
        gsap.to('.hero-media', { yPercent: 16, scale: 1.08, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-bottom', { yPercent: -22, autoAlpha: 0.1, ease: 'none', scrollTrigger: st })
    }, frame)

    return () => ctx.revert()
}

/* =========================================================
   NAVBAR: se materializa al cargar, se esconde al bajar y vuelve al subir
========================================================= */
export function navbarScroll(nav, { retraso = 0 } = {}) {
    if (!nav) return () => {}

    if (!movimientoReducido()) {
        // "Materializar, no solo fundir": el cristal llega con desenfoque y escala a la vez
        gsap.from(nav, {
            autoAlpha: 0,
            y: -14,
            scale: 0.94,
            filter: 'blur(10px)',
            duration: 1.1,
            delay: retraso,
            ease: EASE_OUT,
            clearProps: 'transform,opacity,visibility,filter'
        })
    }

    const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate(self) {
            const y = self.scroll()
            nav.classList.toggle('denso', y > 40)
            // Bajando (y lejos del principio): se esconde. Subiendo: vuelve.
            if (y > 160 && self.direction === 1) nav.classList.add('oculto')
            else if (self.direction === -1 || y <= 160) nav.classList.remove('oculto')
        }
    })

    return () => st.kill()
}

/* =========================================================
   REPRODUCTOR: se abre desde la miniatura y vuelve a ella al cerrar
   (consistencia espacial: el vídeo "sale" de la tarjeta que pulsaste)
========================================================= */
function deltaDesde(caja, marco, origen) {
    const m = marco.getBoundingClientRect()
    const o = origen.getBoundingClientRect()
    const cb = caja.getBoundingClientRect()
    const s = o.width / m.width
    return {
        // El origen de la escala es la esquina del vídeo dentro de la caja
        transformOrigin: `${m.left - cb.left}px ${m.top - cb.top}px`,
        x: o.left - m.left,
        y: o.top - m.top,
        scale: s
    }
}

export function abrirDesde(dialog, origen) {
    const caja = dialog.querySelector('.player-box')
    const marco = dialog.querySelector('.player-frame')
    const extras = dialog.querySelectorAll('.player-bar, .player-close')
    gsap.killTweensOf([caja, ...extras])

    if (movimientoReducido() || !origen) {
        gsap.fromTo(caja, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, clearProps: 'opacity,visibility' })
        return
    }

    const d = deltaDesde(caja, marco, origen)
    gsap.set(caja, { transformOrigin: d.transformOrigin })
    gsap.fromTo(caja,
        { x: d.x, y: d.y, scale: d.scale, borderRadius: 14 / d.scale },
        { x: 0, y: 0, scale: 1, borderRadius: 20, duration: 0.6, ease: 'expo.out', clearProps: 'transform,borderRadius' })
    gsap.fromTo(extras, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, delay: 0.25, clearProps: 'opacity,visibility' })
}

export function cerrarHacia(dialog, origen, alTerminar) {
    const caja = dialog.querySelector('.player-box')
    const marco = dialog.querySelector('.player-frame')
    const extras = dialog.querySelectorAll('.player-bar, .player-close')
    gsap.killTweensOf([caja, ...extras])

    dialog.classList.add('cerrando')
    const fin = () => {
        dialog.classList.remove('cerrando')
        gsap.set([caja, ...extras], { clearProps: 'all' })
        alTerminar()
    }

    if (movimientoReducido() || !origen || !origen.isConnected) {
        gsap.to(caja, { autoAlpha: 0, duration: 0.18, onComplete: fin })
        return
    }

    // Más corta que la entrada: el usuario ya ha decidido irse
    const d = deltaDesde(caja, marco, origen)
    gsap.set(caja, { transformOrigin: d.transformOrigin })
    gsap.to(extras, { autoAlpha: 0, duration: 0.12 })
    gsap.to(caja, { x: d.x, y: d.y, scale: d.scale, duration: 0.38, ease: EASE_IN_OUT, onComplete: fin })
}
