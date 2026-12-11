import { createRouter, createWebHistory } from 'vue-router'
import InicioView from './views/InicioView.vue'
import { OFFSET_NAVBAR, scrollA, refrescarScroll } from './motion'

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

    // Enlaces tipo /#setup: baja a la sección (dejando sitio para el navbar).
    // En escritorio lo hace Lenis (scroll suave); en móvil, el navegador.
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            if (scrollA(savedPosition.top, { inmediato: true })) return false
            return savedPosition
        }
        if (to.hash) {
            const mismaPagina = to.path === from.path
            // Si venimos de otra página, esperar a que se pinte antes de bajar
            return new Promise((resolve) => setTimeout(() => {
                if (scrollA(to.hash, {})) return resolve(false)
                resolve({ el: to.hash, top: OFFSET_NAVBAR, behavior: 'smooth' })
            }, mismaPagina ? 0 : 250))
        }
        if (to.path === from.path) return false
        if (scrollA(0, { inmediato: true })) return false
        return { top: 0 }
    }
})

router.afterEach((to) => {
    if (to.meta.title) document.title = to.meta.title
    // La página nueva cambia las alturas: recalcular los disparadores del scroll
    setTimeout(refrescarScroll, 100)
})

export default router
