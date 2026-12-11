import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', component: HomeView, meta: { title: 'kiney · setups, PC gaming y periféricos' } },
        { path: '/setup', component: () => import('./views/SetupView.vue'), meta: { title: 'Mi setup y recomendaciones · kiney' } },
        { path: '/colabora', component: () => import('./views/ColaboraView.vue'), meta: { title: 'Colabora con kiney' } },
        { path: '/:pathMatch(.*)*', redirect: '/' }
    ],
    scrollBehavior(to, from, saved) {
        if (saved) return saved
        if (to.hash) {
            return new Promise((resolve) => setTimeout(
                () => resolve({ el: to.hash, top: 88 }),
                to.path === from.path ? 0 : 300
            ))
        }
        return { top: 0 }
    }
})

router.afterEach((to) => { if (to.meta.title) document.title = to.meta.title })

export default router
