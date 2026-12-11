<template>
    <section id="inicio" class="hero" aria-labelledby="hero-title">
        <div ref="frame" class="frame">
            <div class="hero-media" aria-hidden="true">
                <!-- Vídeo del setup: 720p en móvil, 1080p en ordenador; el póster es su primer fotograma -->
                <video
                    ref="video"
                    class="hero-photo"
                    :poster="poster"
                    autoplay
                    muted
                    loop
                    playsinline
                    disablepictureinpicture
                    preload="auto"
                    width="1920"
                    height="1080"
                    @play="enPausa = false"
                    @pause="enPausa = true"
                >
                    <source :src="base + 'video/hero-720.mp4'" type="video/mp4" media="(max-width: 820px)">
                    <source :src="base + 'video/hero-1080.mp4'" type="video/mp4">
                </video>
            </div>

            <!-- Pausar el vídeo (lo que se mueve solo más de 5 s debe poder pararse) -->
            <button
                type="button"
                class="hero-pausa"
                :aria-label="enPausa ? 'Reproducir vídeo de fondo' : 'Pausar vídeo de fondo'"
                :aria-pressed="enPausa"
                @click="alternar"
            >
                <svg v-if="enPausa" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor"/></svg>
                <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor"/></svg>
            </button>
            <div class="hero-shade" aria-hidden="true"></div>
            <div class="hero-grain" aria-hidden="true"></div>

            <div class="hero-bottom">
                <h1 id="hero-title" class="wordmark" translate="no" aria-label="kiney">
                    <span class="wm-mask" aria-hidden="true"><span
                        v-for="(letra, i) in 'kiney'"
                        :key="i"
                        class="wm-l"
                    >{{ letra }}</span></span><svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0Z" fill="currentColor"/></svg>
                </h1>

                <div class="hero-side">
                    <p class="hero-blurb">
                        Hey, me alegra verte aquí. Setups, tecnología y proyectos contados
                        sin prisa. ¿Por dónde quieres empezar?
                    </p>

                    <div class="hero-actions">
                        <a href="#contenido" class="btn">
                            Ver vídeos
                            <span class="btn-arrow" aria-hidden="true"><i class="pi pi-arrow-right"></i></span>
                        </a>
                        <a href="#setup" class="btn-ghost">Mi setup</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { entradaHero, parallaxHero } from '@/motion'

const base = import.meta.env.BASE_URL

export default {
    name: 'Bienvenida',

    data() {
        return {
            base,
            poster: base + 'video/hero-poster.jpg',
            enPausa: false
        }
    },

    methods: {
        alternar() {
            const v = this.$refs.video
            if (!v) return
            if (v.paused) v.play().catch(() => {})
            else v.pause()
        }
    },

    mounted() {
        // Autoplay en silencio y en bucle. Vue pone "muted" como propiedad y no como atributo,
        // y Safari/Chrome solo dejan arrancar solo un vídeo que tenga el atributo: lo forzamos.
        const v = this.$refs.video
        if (v) {
            v.muted = true
            v.defaultMuted = true
            v.setAttribute('muted', '')
            v.play().catch(() => {
                // Si el navegador lo bloquea (p. ej. modo ahorro de batería), se reintenta al primer toque
                const reintentar = () => v.play().catch(() => {})
                window.addEventListener('pointerdown', reintentar, { once: true })
            })
        }

        // Entrada coreografiada (letras, estrella, texto) y parallax al bajar: ver motion.js
        this.quitarEntrada = entradaHero(this.$refs.frame)
        this.quitarParallax = parallaxHero(this.$refs.frame)
    },

    beforeUnmount() {
        this.quitarEntrada?.()
        this.quitarParallax?.()
    }
}
</script>

<style scoped>
.hero {
    padding: var(--gutter);
}

.frame {
    position: relative;
    isolation: isolate;
    overflow: hidden;

    min-height: calc(100svh - 2 * var(--gutter));
    border-radius: var(--r-frame);

    display: flex;
    align-items: flex-end;

    background: var(--surface);
}

/* Capa que mueve el parallax (la animación de entrada va en la foto) */
.hero-media {
    position: absolute;
    inset: 0;
    z-index: -3;
    will-change: transform;
}

.hero-photo {
    position: absolute;
    inset: 0;

    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 50%;

    filter: saturate(0.9) contrast(1.05);
}

/* Degradado para que el texto se lea sobre la foto */
.hero-shade {
    position: absolute;
    inset: 0;
    z-index: -2;

    background:
        linear-gradient(180deg, rgba(11, 10, 9, 0.35) 0%, rgba(11, 10, 9, 0) 22%),
        linear-gradient(0deg, rgba(11, 10, 9, 0.92) 0%, rgba(11, 10, 9, 0.55) 30%, rgba(11, 10, 9, 0) 62%);
}

/* Grano de película */
.hero-grain {
    position: absolute;
    inset: -50%;
    z-index: -1;

    opacity: 0.16;
    mix-blend-mode: overlay;
    pointer-events: none;

    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.hero-pausa {
    position: absolute;
    top: clamp(16px, 2.4vw, 28px);
    right: clamp(16px, 2.4vw, 28px);
    z-index: 1;

    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    padding: 0;

    border-radius: 50%;
    border: 1px solid var(--glass-edge);
    background: var(--glass-fill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    box-shadow: var(--glass-shadow);
    color: var(--cream);
    cursor: pointer;

    opacity: 0.75;
    transition: opacity var(--fast) var(--ease), transform var(--fast) var(--ease);
}

.hero-pausa svg {
    width: 14px;
    height: 14px;
}

.hero-pausa:hover,
.hero-pausa:focus-visible {
    opacity: 1;
}

.hero-pausa:active {
    transform: scale(0.94);
}

.hero-bottom {
    width: 100%;
    padding: 0 clamp(20px, 3.2vw, 48px) clamp(20px, 3vw, 40px);

    display: grid;
    grid-template-columns: 1fr minmax(260px, 340px);
    align-items: end;
    gap: 32px;
}

.wordmark {
    display: flex;
    align-items: flex-start;

    margin: 0 0 0 -0.04em;

    color: var(--cream);
    font-size: clamp(6rem, 22vw, 20rem);
    font-weight: 500;
    line-height: 0.92;
    letter-spacing: -0.065em;
}

/* Cada letra sube desde detrás de esta máscara (el hueco de abajo deja sitio a la "y") */
.wm-mask {
    display: inline-flex;
    overflow: hidden;
    padding: 0.04em 0.02em 0.14em;
    margin: -0.04em -0.02em -0.14em;
}

.wm-l {
    display: inline-block;
    transform-origin: 0% 100%;
}

.star {
    width: 0.16em;
    height: 0.16em;
    margin: 0.02em 0 0 0.1em;
    flex-shrink: 0;
}

.hero-side {
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding-bottom: 6px;
}

.hero-blurb {
    margin: 0;
    color: var(--cream-dim);
    font-size: 15px;
    line-height: 1.45;
    letter-spacing: -0.012em;
}

.hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

@media (max-width: 820px) {
    .hero-bottom {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .hero-photo {
        object-position: 42% 50%;
    }

    /* En móvil el navbar ocupa el ancho de arriba: el botón queda justo debajo */
    .hero-pausa {
        top: calc(84px + env(safe-area-inset-top, 0px));
        width: 36px;
        height: 36px;
    }

    .wordmark {
        font-size: 30vw;
    }
}

</style>
