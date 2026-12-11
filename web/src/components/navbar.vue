<template>
    <nav ref="nav" class="menu" aria-label="Principal">
        <ul class="menu-list">
            <li>
                <RouterLink :to="{ path: '/', hash: '#inicio' }" class="logo-link" aria-label="kiney, ir al inicio">
                    <img
                        class="logo"
                        src="../assets/kiney-logo.jpg"
                        alt=""
                        width="34"
                        height="34"
                    >
                </RouterLink>
            </li>

            <li v-for="item in menuItems" :key="item.name" :class="{ 'solo-escritorio': item.soloEscritorio }">
                <RouterLink
                    :to="item.to"
                    class="menu-link"
                    :class="{ activo: item.pagina && route.path === item.to }"
                    :aria-current="item.pagina && route.path === item.to ? 'page' : undefined"
                >
                    {{ item.name }}
                </RouterLink>
            </li>
        </ul>
    </nav>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { navbarScroll } from '@/motion'

const route = useRoute()
const nav = ref(null)

// Se materializa al cargar (en la portada, cuando el wordmark ya está subiendo),
// se esconde al bajar y vuelve al subir
let quitar
onMounted(() => {
    quitar = navbarScroll(nav.value, { retraso: location.pathname === '/' ? 0.45 : 0.05 })
})
onBeforeUnmount(() => quitar?.())

// Secciones de la portada (hash) y páginas aparte (pagina: true)
const menuItems = [
    { name: 'Vídeos', to: { path: '/', hash: '#contenido' } },
    { name: 'Mi setup', to: { path: '/', hash: '#setup' } },
    { name: 'Recomendaciones', to: '/recomendaciones', pagina: true },
    { name: 'Comunidad', to: { path: '/', hash: '#comunidad' }, soloEscritorio: true },
    { name: 'Contacto', to: { path: '/', hash: '#contacto' } }
]
</script>

<style scoped>
/* Cápsula de cristal flotante, centrada arriba (Liquid Glass) */
.menu {
    position: fixed;
    top: calc(var(--gutter) + 12px + env(safe-area-inset-top, 0px));
    left: 50%;
    z-index: 1000;

    width: min(720px, 100% - 2 * var(--gutter) - 16px);
    transform: translateX(-50%);

    border-radius: var(--r-pill);
    border: 1px solid var(--glass-edge);
    background: var(--glass-fill);
    /* Tinte oscuro bajo el cristal: el texto se lee también sobre las luces del vídeo */
    background-color: rgba(20, 19, 17, 0.3);
    -webkit-backdrop-filter: blur(24px) saturate(190%);
    backdrop-filter: blur(24px) saturate(190%);
    box-shadow: var(--glass-shadow);

    -webkit-user-select: none;
    user-select: none;

    transition:
        translate 420ms var(--ease-out),
        background-color 320ms var(--ease),
        box-shadow 320ms var(--ease);
}

/* Al bajar se esconde hacia arriba; al subir vuelve. Con el foco dentro (teclado) no se va. */
.menu.oculto:not(:focus-within) {
    translate: 0 calc(-100% - var(--gutter) - 24px - env(safe-area-inset-top, 0px));
    transition: translate 360ms var(--ease-in-out);
}

/* Lejos del principio, el cristal se vuelve más denso para separarse del contenido */
.menu.denso {
    background-color: rgba(20, 19, 17, 0.55);
    box-shadow: var(--glass-shadow), 0 18px 40px -12px rgba(0, 0, 0, 0.55);
}

/* Brillo especular en el borde superior */
.menu::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    background: radial-gradient(120% 140% at 50% -40%, rgba(255, 255, 255, 0.22), transparent 55%);
}

.menu-list {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;

    list-style: none;

    min-height: 52px;

    margin: 0;
    padding: 0 8px 0 9px;
}

.menu-list li {
    display: flex;
    align-items: center;
}

.logo-link {
    display: block;
    border-radius: 50%;
}

.logo {
    height: 34px;
    width: 34px;

    object-fit: cover;

    border-radius: 50%;
}

.menu-link {
    position: relative;
    display: inline-block;
    padding: 8px clamp(8px, 1.6vw, 18px);

    color: var(--cream-dim);
    font-size: 14px;
    letter-spacing: -0.016em;

    transition: color var(--base) var(--ease);
}

/* Subrayado que se dibuja de izquierda a derecha y se recoge hacia la derecha */
.menu-link::after {
    content: "";
    position: absolute;
    left: clamp(8px, 1.6vw, 18px);
    right: clamp(8px, 1.6vw, 18px);
    bottom: 4px;

    height: 1.5px;
    border-radius: 2px;

    background: linear-gradient(90deg, rgba(239, 232, 218, 0.4), var(--cream) 50%, rgba(239, 232, 218, 0.4));
    box-shadow: 0 0 8px rgba(239, 232, 218, 0.45);

    transform: scaleX(0);
    transform-origin: right center;
    transition: transform 420ms var(--ease);
}

.menu-link:active {
    opacity: 0.7;
}

.menu-link:hover,
.menu-link:focus-visible {
    color: var(--cream);
    text-decoration: none;
}

.menu-link.activo {
    color: var(--cream);
}

.menu-link:hover::after,
.menu-link:focus-visible::after,
.menu-link.activo::after {
    transform: scaleX(1);
    transform-origin: left center;
}

@media (prefers-reduced-transparency: reduce) {
    .menu {
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        background: #1c1a17;
    }
}

@media (prefers-reduced-motion: reduce) {
    .menu,
    .menu.oculto:not(:focus-within) {
        translate: none;
    }
}

@media (max-width: 480px) {
    .menu-list {
        min-height: 52px;
        padding: 0 6px 0 8px;
    }

    .logo {
        height: 30px;
        width: 30px;
    }

    .menu-link {
        padding: 8px 6px;
        font-size: 12.5px;
    }

    .menu-link::after {
        left: 6px;
        right: 6px;
    }

    .solo-escritorio {
        display: none !important;
    }
}
</style>
