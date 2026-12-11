// v-reveal: aparece al entrar en pantalla (opacidad + 16px). Sin movimiento si se pide reducirlo.
const observador = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entradas) => {
        for (const e of entradas) {
            if (e.isIntersecting) {
                e.target.classList.add('is-in')
                observador.unobserve(e.target)
            }
        }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    : null

export const vReveal = {
    mounted(el, { value }) {
        el.classList.add('reveal')
        if (value) el.style.setProperty('--d', `${value}ms`)
        if (observador) observador.observe(el)
        else el.classList.add('is-in')
    },
    unmounted(el) { observador?.unobserve(el) }
}
