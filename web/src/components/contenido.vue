<template>
    <section id="contenido" class="section" aria-labelledby="contenido-title">

        <header v-reveal:titulo class="section-head">
            <span class="eyebrow">Contenido</span>
            <h2 id="contenido-title" class="display">Lo más visto del canal.</h2>
            <p class="lead">
                Setups, proyectos y todo lo que voy montando por el camino.
            </p>
        </header>

        <!-- CABECERA DEL CANAL -->
        <div v-reveal class="channel">
            <div class="channel-main">
                <img
                    class="channel-logo"
                    src="../assets/kiney-logo.jpg"
                    alt=""
                    width="64"
                    height="64"
                >

                <div>
                    <h3 class="channel-name" translate="no">kiney</h3>
                    <p class="channel-meta">
                        {{ channel.handle }} · {{ channel.subscribers }} suscriptores · {{ channel.videos }} vídeos
                    </p>
                </div>
            </div>

            <a
                class="btn"
                :href="channel.url"
                target="_blank"
                rel="noopener noreferrer"
            >
                Suscribirse
                <span class="btn-arrow" aria-hidden="true"><i class="pi pi-youtube"></i></span>
            </a>
        </div>

        <!-- GRID DE VÍDEOS -->
        <ol class="videos" aria-label="Vídeos más vistos">
            <li
                v-for="(video, i) in videos"
                :key="video.id"
                v-reveal
                class="video"
            >
                <a
                    class="video-link"
                    :href="watchUrl(video)"
                    target="_blank"
                    rel="noopener noreferrer"
                    @click="abrir($event, video)"
                >
                    <div class="thumb">
                        <img
                            v-if="!video.sinMiniatura"
                            :src="video.miniatura"
                            alt=""
                            width="1280"
                            height="720"
                            :loading="i === 0 ? 'eager' : 'lazy'"
                            decoding="async"
                            @error="fallbackMiniatura(video)"
                        >
                        <div v-else class="placeholder" aria-hidden="true">
                            <i class="pi pi-play-circle"></i>
                        </div>

                        <span class="shade" aria-hidden="true"></span>

                        <span class="play" aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="26" height="26" focusable="false">
                                <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10-6.4c.6-.4.6-1.3 0-1.7l-10-6.4C8.9 4.3 8 4.8 8 5.6z" />
                            </svg>
                        </span>

                        <span class="rank" aria-hidden="true">#{{ i + 1 }}</span>
                        <span class="duration">
                            <span class="sr-only">Duración </span>{{ video.duration }}
                        </span>
                        <span class="progress" aria-hidden="true"></span>
                    </div>

                    <h3 class="video-title">{{ video.title }}</h3>
                    <p class="video-meta">
                        <span>{{ compacto(video.views) }} visualizaciones</span>
                        <span aria-hidden="true"> · </span>
                        <time :datetime="video.published" :title="fechaLarga(video.published)">{{ haceCuanto(video.published) }}</time>
                        <span class="likes">
                            <span aria-hidden="true"> · </span>
                            <i class="pi pi-thumbs-up" aria-hidden="true"></i>
                            {{ compacto(video.likes) }}<span class="sr-only"> me gusta</span>
                        </span>
                    </p>
                </a>
            </li>
        </ol>

        <!-- REPRODUCTOR -->
        <dialog
            ref="dialog"
            class="player"
            :aria-label="actual ? actual.title : 'Reproductor'"
            @close="cerrado"
            @cancel.prevent="cerrar"
            @click="clickFondo"
        >
            <div class="player-box">
                <div class="player-frame">
                    <iframe
                        v-if="actual"
                        :src="embedUrl(actual)"
                        :title="actual.title"
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowfullscreen
                        referrerpolicy="strict-origin-when-cross-origin"
                    ></iframe>
                </div>

                <div class="player-bar">
                    <p class="player-title">{{ actual && actual.title }}</p>
                    <a
                        v-if="actual"
                        class="player-yt"
                        :href="watchUrl(actual)"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Ver en YouTube
                    </a>
                </div>

                <button type="button" class="player-close" aria-label="Cerrar vídeo" @click="cerrar">
                    <i class="pi pi-times" aria-hidden="true"></i>
                </button>
            </div>
        </dialog>

    </section>
</template>


<script>
import { pararScroll, reanudarScroll, abrirDesde, cerrarHacia } from '@/motion'

import { VIDEOS } from '@/data/videos'

const nf = new Intl.NumberFormat('es-ES', { notation: 'compact', maximumFractionDigits: 1 })
const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })
const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })

export default {
    name: 'contenido',

    data() {
        return {
            channel: {
                url: 'https://www.youtube.com/@elkiney',
                handle: '@elkiney',
                subscribers: '3,67 mil',
                videos: 42
            },

            videos: VIDEOS.map((v) => ({
                ...v,
                miniatura: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`,
                sinMiniatura: false
            })),

            actual: null
        }
    },

    beforeUnmount() {
        document.documentElement.classList.remove('no-scroll')
        reanudarScroll()
    },

    methods: {
        watchUrl(v) {
            return `https://www.youtube.com/watch?v=${v.id}`
        },

        embedUrl(v) {
            return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`
        },

        compacto(n) {
            return nf.format(n)
        },

        fechaLarga(iso) {
            return df.format(new Date(iso + 'T12:00:00'))
        },

        haceCuanto(iso) {
            const dias = Math.round((new Date(iso + 'T12:00:00') - Date.now()) / 86400000)
            const abs = Math.abs(dias)
            if (abs < 7) return rtf.format(dias, 'day')
            if (abs < 30) return rtf.format(Math.round(dias / 7), 'week')
            if (abs < 365) return rtf.format(Math.round(dias / 30), 'month')
            return rtf.format(Math.round(dias / 365), 'year')
        },

        fallbackMiniatura(v) {
            // maxresdefault no existe en todos los vídeos: probamos hqdefault y, si no, el hueco
            if (v.miniatura.includes('maxresdefault')) v.miniatura = `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`
            else v.sinMiniatura = true
        },

        abrir(e, video) {
            const dialog = this.$refs.dialog
            // Sin <dialog> (navegadores muy antiguos) o con Ctrl/Cmd: se abre YouTube
            if (!dialog || typeof dialog.showModal !== 'function') return
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
            e.preventDefault()
            this.actual = video
            // La miniatura pulsada: el reproductor crece desde ella y vuelve a ella
            this.origen = e.currentTarget.querySelector('.thumb')
            dialog.showModal()
            document.documentElement.classList.add('no-scroll')
            pararScroll()
            abrirDesde(dialog, this.origen)
        },

        cerrar() {
            const dialog = this.$refs.dialog
            if (!dialog?.open || dialog.classList.contains('cerrando')) return
            cerrarHacia(dialog, this.origen, () => dialog.close())
        },

        cerrado() {
            // Quitar el iframe para que el vídeo deje de sonar
            this.actual = null
            document.documentElement.classList.remove('no-scroll')
            reanudarScroll()
        },

        clickFondo(e) {
            if (e.target === this.$refs.dialog) this.cerrar()
        }
    }
}
</script>


<style scoped>
/* =========================
   CANAL
========================= */

.channel {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;

    margin-bottom: 28px;
    padding: 20px 20px 20px 24px;

    background: var(--glass-fill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    border-radius: var(--r-card);
}

.channel-main {
    display: flex;
    align-items: center;
    gap: 18px;
    min-width: 0;
}

.channel-logo {
    width: 64px;
    height: 64px;
    flex-shrink: 0;

    object-fit: cover;
    border-radius: 50%;
}

.channel-name {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.025em;
}

.channel-meta {
    margin: 2px 0 0;
    color: var(--muted);
    font-size: 14px;
}

/* =========================
   VÍDEOS
========================= */

.videos {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 36px 20px;

    margin: 0;
    padding: 0;
    list-style: none;
}

.video {
    min-width: 0;
}

.video-link {
    display: block;
    color: inherit;
    border-radius: var(--r-thumb);
    -webkit-tap-highlight-color: transparent;
}

.video-link:hover {
    text-decoration: none;
}

.thumb {
    position: relative;
    overflow: hidden;
    isolation: isolate;

    aspect-ratio: 16 / 9;
    border-radius: var(--r-thumb);
    border: 1px solid var(--hairline);

    background: var(--surface-raised);
    transition:
        border-color var(--base) var(--ease),
        transform var(--base) var(--ease),
        box-shadow var(--base) var(--ease);
}

.thumb img,
.thumb .placeholder {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;

    transition: transform 600ms var(--ease), filter var(--base) var(--ease);
}

.thumb .placeholder {
    display: grid;
    place-items: center;
    color: var(--muted);
    font-size: 32px;
}

/* Oscurecido suave para que el botón destaque */
.shade {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(11, 10, 9, 0.15) 0%, rgba(11, 10, 9, 0.55) 100%);
    opacity: 0;
    transition: opacity var(--base) var(--ease);
}

/* Botón de play de cristal */
.play {
    position: absolute;
    top: 50%;
    left: 50%;
    display: grid;
    place-items: center;

    width: 68px;
    height: 68px;
    margin: -34px 0 0 -34px;
    border-radius: 50%;

    background: var(--glass-fill-strong);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    color: var(--cream);

    opacity: 0;
    transform: scale(0.72);
    transition:
        opacity var(--base) var(--ease),
        transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.play svg {
    margin-left: 3px;
    fill: currentColor;
    transition: transform var(--base) var(--ease);
}

/* Onda que sale del botón, como un "pulso" al pasar por encima */
.play::after {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: 50%;
    border: 1.5px solid rgba(239, 232, 218, 0.55);
    opacity: 0;
}

.rank {
    position: absolute;
    left: 10px;
    top: 10px;

    padding: 3px 9px;
    border-radius: var(--r-pill);

    background: rgba(11, 10, 9, 0.45);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: var(--cream);
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

.duration {
    position: absolute;
    right: 10px;
    bottom: 10px;

    padding: 3px 7px;
    border-radius: 6px;

    background: rgba(11, 10, 9, 0.45);
    -webkit-backdrop-filter: blur(12px) saturate(160%);
    backdrop-filter: blur(12px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: var(--cream);
    font-size: 12px;
    font-variant-numeric: tabular-nums;

    transition: transform var(--base) var(--ease);
}

/* Barra de avance al estilo de la vista previa de YouTube */
.progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;

    background: var(--cream);
    box-shadow: 0 0 10px rgba(239, 232, 218, 0.6);
    transform: scaleX(0);
    transform-origin: left;
    opacity: 0;
}

/* --- Hover (solo con ratón) y foco con teclado --- */
@media (hover: hover) and (pointer: fine) {
    .video-link:hover .thumb {
        border-color: var(--hairline-strong);
        transform: translateY(-2px);
        box-shadow: 0 18px 40px -20px rgba(0, 0, 0, 0.8);
    }

    .video-link:hover .thumb img,
    .video-link:hover .thumb .placeholder {
        transform: scale(1.05);
    }

    .video-link:hover .shade { opacity: 1; }

    .video-link:hover .play {
        opacity: 1;
        transform: scale(1);
    }

    .video-link:hover .play::after {
        animation: pulso 1.6s var(--ease) 0.25s infinite;
    }

    .video-link:hover .progress {
        opacity: 1;
        animation: avance 4s linear 0.3s forwards;
    }

    .video-link:hover .duration { transform: translateY(-5px); }

    .video-link:hover .video-title { color: #fff; }
}

.video-link:focus-visible .shade { opacity: 1; }
.video-link:focus-visible .play { opacity: 1; transform: scale(1); }

.video-link:active .play { transform: scale(0.92); }

/* En táctil (iPhone, Android) el botón se ve siempre, más pequeño */
@media (hover: none), (pointer: coarse) {
    .shade { opacity: 0.2; }

    .play {
        width: 56px;
        height: 56px;
        margin: -28px 0 0 -28px;
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes pulso {
    0%   { opacity: 0.8; transform: scale(1); }
    100% { opacity: 0;   transform: scale(1.55); }
}

@keyframes avance {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
}

.video-title {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;

    margin: 14px 0 4px;

    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.022em;
    transition: color var(--fast) var(--ease);
}

.video-meta {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
    font-variant-numeric: tabular-nums;
}

.likes .pi {
    font-size: 12px;
    margin-right: 2px;
}

/* =========================
   REPRODUCTOR (modal)
========================= */

.player {
    width: min(1040px, 100vw - 32px);
    max-width: none;
    max-height: none;
    margin: auto;
    padding: 0;

    background: transparent;
    border: 0;
    color: var(--cream);
    overflow: visible;
}

.player::backdrop {
    background: rgba(5, 5, 4, 0.72);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    backdrop-filter: blur(18px) saturate(140%);
}

/* La caja la anima GSAP desde la miniatura (motion.js); aquí solo el fondo */
.player[open]::backdrop {
    animation: fundido 400ms var(--ease-out);
}

.player.cerrando::backdrop {
    animation: fundido-fuera 380ms var(--ease-in-out) forwards;
}

.player.cerrando {
    pointer-events: none;
}

.player-box {
    position: relative;
    padding: 10px;

    background: var(--glass-fill);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    border-radius: var(--r-card);
}

.player-frame {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    /* Que quepa también en horizontal en el móvil */
    max-height: calc(100svh - 120px);
    margin: 0 auto;

    border-radius: var(--r-thumb);
    background: #000;
}

@supports not (height: 100svh) {
    .player-frame { max-height: calc(100vh - 120px); }
}

.player-frame iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
}

.player-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 6px 4px;
}

.player-title {
    margin: 0;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.016em;
}

.player-yt {
    flex-shrink: 0;
    color: var(--link);
    font-size: 14px;
}

.player-close {
    position: absolute;
    top: -14px;
    right: -14px;
    display: grid;
    place-items: center;

    width: 40px;
    height: 40px;
    border-radius: 50%;

    background: var(--glass-fill-strong);
    -webkit-backdrop-filter: var(--glass-blur);
    backdrop-filter: var(--glass-blur);
    border: 1px solid var(--glass-edge);
    box-shadow: var(--glass-shadow);
    color: var(--cream);
    cursor: pointer;
    font-size: 14px;
    transition: transform var(--fast) var(--ease), border-color var(--fast) var(--ease);
}

@media (hover: hover) and (pointer: fine) {
    .player-close:hover {
        transform: scale(1.06);
        border-color: var(--hairline-strong);
    }
}

.player-close:active {
    transform: scale(0.94);
}

@keyframes fundido-fuera {
    to { opacity: 0; }
}

@keyframes fundido {
    from { opacity: 0; }
    to   { opacity: 1; }
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 900px) {
    .videos {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 600px) {
    .channel {
        flex-direction: column;
        align-items: flex-start;
    }

    .videos {
        grid-template-columns: 1fr;
    }

    .player {
        width: calc(100vw - 20px);
    }

    .player-box {
        padding: 6px;
    }

    .player-close {
        top: -50px;
        right: 4px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .thumb,
    .thumb img,
    .play,
    .duration {
        transition: opacity var(--fast) linear;
    }

    .video-link:hover .thumb,
    .video-link:hover .thumb img,
    .video-link:hover .duration,
    .play {
        transform: none !important;
    }

    .video-link:hover .play::after,
    .video-link:hover .progress,
    .player[open]::backdrop,
    .player.cerrando::backdrop {
        animation: none;
    }
}
</style>
