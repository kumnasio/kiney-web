import { createRouter, createWebHistory } from 'vue-router'
import InicioView from './views/InicioView.vue'
import { OFFSET_NAVBAR, refrescarScroll } from './motion'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            name: 'inicio',
            component: InicioView,
            meta: { title: 'kiney · setups, tecnología y proyectos' }
        },
        {
            path: '/recomendaciones',
            name: 'recomendaciones',
            component: () => import('./views/RecomendacionesView.vue'),
            meta: { title: 'Recomendaciones · kiney' }
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/'
        }
    ],

    // Enlaces tipo /#setup: baja a la sección (dejando sitio para el navbar)
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) {
            const mismaPagina = to.path === from.path
            // Si venimos de otra página, esperar a que se pinte (y carguen los datos) antes de bajar
            return new Promise((resolve) => setTimeout(() => {
                resolve({ el: to.hash, top: OFFSET_NAVBAR, behavior: 'smooth' })
            }, mismaPagina ? 0 : 250))
        }
        if (to.path === from.path) return false
        return { top: 0 }
    }
})

router.afterEach((to, from) => {
    if (to.meta.title) document.title = to.meta.title
    // Página nueva = alturas nuevas: recalcular los disparadores del scroll.
    // Solo al cambiar de página: dentro de la misma, refrescar cortaría el desplazamiento suave.
    if (to.path !== from.path) setTimeout(refrescarScroll, 100)
})

export default router
