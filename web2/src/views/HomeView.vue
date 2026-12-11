<template>
  <!-- 1 · Portada -->
  <section class="hero" aria-labelledby="hero-title">
    <video
      ref="video"
      class="hero-video"
      autoplay muted loop playsinline
      preload="metadata"
      poster="/video/hero-poster.jpg"
      aria-hidden="true"
    >
      <source src="/video/hero-720.mp4" type="video/mp4" media="(max-width: 900px)">
      <source src="/video/hero-1080.mp4" type="video/mp4">
    </video>
    <div class="hero-shade" aria-hidden="true"></div>

    <div class="wrap hero-in">
      <p class="eyebrow hero-enter" style="--n: 0">Setups <span class="dot">·</span> PC gaming <span class="dot">·</span> Periféricos</p>
      <h1 id="hero-title" class="display hero-enter" style="--n: 1">Probado en mi mesa <br>antes de recomendártelo.</h1>
      <p class="lead hero-enter" style="--n: 2">
        Soy <span translate="no">kiney</span>. Pruebo monitores, ratones y PCs en mi propio setup y te cuento
        lo que de verdad merece tu dinero.
      </p>
      <div class="hero-ctas hero-enter" style="--n: 3">
        <RouterLink to="/setup" class="btn btn-primary">
          Explora mi setup
          <svg class="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </RouterLink>
        <a :href="REDES.youtube.url" target="_blank" rel="noopener" class="btn btn-ghost">Ver el canal</a>
      </div>
    </div>

    <div class="wrap hero-foot">
      <dl class="stats hero-enter" style="--n: 4">
        <div><dt>suscriptores</dt><dd>{{ fmt(CIFRAS.suscriptores) }}</dd></div>
        <div><dt>visualizaciones</dt><dd>{{ fmt(CIFRAS.visitasTotales) }}</dd></div>
        <div><dt>en un solo vídeo</dt><dd>{{ fmt(CIFRAS.mejorVideo) }}</dd></div>
      </dl>
      <button type="button" class="pause" :aria-label="enPausa ? 'Reproducir vídeo de fondo' : 'Pausar vídeo de fondo'" @click="alternarVideo">
        <svg v-if="enPausa" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5-7-4.5Z" fill="currentColor"/></svg>
        <svg v-else width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor"/></svg>
      </button>
    </div>
  </section>

  <!-- 2 · El setup interactivo -->
  <section class="section" id="setup" aria-labelledby="setup-title">
    <div class="wrap">
      <div class="section-head">
        <div v-reveal>
          <p class="eyebrow">01 <span class="dot">/</span> El setup</p>
          <h2 id="setup-title" class="headline">Toca cualquier cosa de la mesa.</h2>
        </div>
        <p class="lead" v-reveal="80">Todo lo que ves lo uso a diario. Pulsa un punto para saber qué es y dónde comprarlo.</p>
      </div>
      <div v-reveal="120">
        <SetupShowroom :items="setup" :foto="FOTO_SETUP" />
      </div>
      <div class="more" v-reveal>
        <RouterLink to="/setup" class="link">Ver el setup completo y mis recomendaciones →</RouterLink>
      </div>
    </div>
  </section>

  <!-- 3 · Vídeos -->
  <section class="section alt" id="videos" aria-labelledby="videos-title">
    <div class="wrap">
      <div class="section-head">
        <div v-reveal>
          <p class="eyebrow">02 <span class="dot">/</span> Vídeos</p>
          <h2 id="videos-title" class="headline">Lo que más habéis visto.</h2>
        </div>
        <a :href="REDES.youtube.url" target="_blank" rel="noopener" class="btn btn-ghost" v-reveal="80">Suscríbete en YouTube</a>
      </div>
      <div class="videos">
        <VideoCard v-for="(v, i) in VIDEOS" :key="v.id" :v="v" :compact="i > 0" v-reveal="i * 60" />
      </div>
    </div>
  </section>

  <!-- 4 · Recomendaciones destacadas -->
  <section class="section" aria-labelledby="reco-title">
    <div class="wrap">
      <div class="section-head">
        <div v-reveal>
          <p class="eyebrow">03 <span class="dot">/</span> Recomendaciones</p>
          <h2 id="reco-title" class="headline">Mis favoritos ahora mismo.</h2>
        </div>
        <RouterLink to="/setup#recomendaciones" class="btn btn-ghost" v-reveal="80">Ver todas</RouterLink>
      </div>
      <div class="grid-3">
        <ProductCard v-for="(p, i) in favoritos" :key="p.nombre" :p="p" v-reveal="i * 60" />
      </div>
    </div>
  </section>

  <!-- 5 · Marcas -->
  <section class="section" aria-labelledby="marcas-title">
    <div class="wrap">
      <div class="brand-band" v-reveal>
        <div class="bb-copy">
          <p class="eyebrow">¿Eres una marca?</p>
          <h2 id="marcas-title" class="headline">Hablemos de tu próximo lanzamiento.</h2>
          <p class="lead">
            Un público de jugadores de PC que compra hardware: el {{ PUBLICO.edad18a34 }} % tiene entre 18 y 34 años,
            repartido entre España y Latinoamérica.
          </p>
          <RouterLink to="/colabora" class="btn btn-primary">
            Colabora conmigo
            <svg class="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </RouterLink>
        </div>
        <dl class="bb-stats">
          <div><dt>visualizaciones en 90 días</dt><dd>{{ fmt(CIFRAS.visitas90d) }}</dd></div>
          <div><dt>público de 18 a 34 años</dt><dd>{{ PUBLICO.edad18a34 }} %</dd></div>
          <div><dt>países principales</dt><dd class="flags">MX · AR · ES</dd></div>
        </dl>
      </div>
    </div>
  </section>

  <!-- 6 · Comunidad -->
  <section class="section tight" aria-labelledby="comunidad-title">
    <div class="wrap">
      <div class="section-head">
        <div v-reveal>
          <p class="eyebrow">04 <span class="dot">/</span> Comunidad</p>
          <h2 id="comunidad-title" class="headline">Pásate a charlar.</h2>
        </div>
      </div>
      <div class="social">
        <a :href="REDES.discord.url" target="_blank" rel="noopener" class="soc soc-big" v-reveal>
          <span class="eyebrow">Discord</span>
          <strong>Dudas de setup, ofertas que encuentro y partidas.</strong>
          <span class="go">Unirme al servidor →</span>
        </a>
        <a :href="REDES.tiktok.url" target="_blank" rel="noopener" class="soc" v-reveal="60">
          <span class="eyebrow">TikTok</span>
          <strong>{{ REDES.tiktok.usuario }}</strong>
          <span class="go">Ver vídeos cortos →</span>
        </a>
        <a :href="REDES.youtube.url" target="_blank" rel="noopener" class="soc" v-reveal="120">
          <span class="eyebrow">YouTube</span>
          <strong>{{ REDES.youtube.usuario }}</strong>
          <span class="go">Suscribirme →</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useHoja, esSi } from '@/composables/useHoja'
import { FOTO_SETUP } from '@/data/fuentes'
import { CIFRAS, PUBLICO, REDES, VIDEOS, fmt } from '@/data/canal'
import SetupShowroom from '@/components/SetupShowroom.vue'
import VideoCard from '@/components/VideoCard.vue'
import ProductCard from '@/components/ProductCard.vue'

const { filas: setup } = useHoja('setup')
const { filas: reco } = useHoja('recomendaciones')
const favoritos = computed(() => {
  const fav = reco.value.filter((p) => esSi(p.destacado))
  return (fav.length >= 3 ? fav : [...fav, ...reco.value.filter((p) => !esSi(p.destacado))]).slice(0, 3)
})

const video = ref(null)
const enPausa = ref(false)
const alternarVideo = () => {
  const v = video.value
  if (!v) return
  if (v.paused) { v.play(); enPausa.value = false } else { v.pause(); enPausa.value = true }
}
</script>

<style scoped>
/* Portada */
.hero {
  position: relative;
  min-height: 100svh;
  display: grid;
  grid-template-rows: 1fr auto;
  overflow: hidden;
  isolation: isolate;
}
.hero-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
.hero-shade {
  position: absolute; inset: 0; z-index: -1;
  background:
    linear-gradient(90deg, rgba(9, 8, 11, 0.85) 0%, rgba(9, 8, 11, 0.35) 55%, transparent 80%),
    linear-gradient(180deg, rgba(9, 8, 11, 0.5) 0%, transparent 25%, transparent 55%, var(--bg) 100%);
}
.hero-in { align-self: end; display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; padding-top: 140px; padding-bottom: 40px; }
.hero-in .display { max-width: 11em; }
.hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
.hero-foot { display: flex; align-items: end; justify-content: space-between; gap: 24px; padding-bottom: 32px; }

.stats { display: flex; gap: clamp(24px, 5vw, 64px); margin: 0; padding-top: 24px; border-top: 1px solid var(--line-strong); }
.stats div { display: grid; gap: 4px; }
.stats dt { order: 2; font: 500 11px/1.3 var(--font-mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
.stats dd { order: 1; margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.6rem, 3vw, 2.25rem); letter-spacing: -0.04em; line-height: 1; }

.pause {
  width: 40px; height: 40px; border-radius: 50%; border: 0; flex: none;
  display: grid; place-items: center; cursor: pointer;
  background: rgba(244, 239, 233, 0.08); color: var(--text);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  transition: transform 160ms var(--ease-out), background-color 200ms ease;
}
.pause:active { transform: scale(0.94); }

/* Entrada de la portada, escalonada */
.hero-enter { animation: subir 900ms var(--ease-out) both; animation-delay: calc(var(--n) * 90ms + 150ms); }
@keyframes subir { from { opacity: 0; transform: translateY(24px); } }
@media (prefers-reduced-motion: reduce) { .hero-enter { animation-name: aparecer; } @keyframes aparecer { from { opacity: 0; } } }

/* Secciones */
.alt { background: linear-gradient(180deg, transparent, var(--surface) 18%, var(--surface) 82%, transparent); }
.tight { padding-bottom: 0; }
.more { margin-top: 28px; }
.link { color: var(--muted); font-weight: 500; transition: color 200ms ease; }
.link:hover { color: var(--amber); }

.videos { display: grid; grid-template-columns: 1.55fr 1fr; grid-auto-rows: min-content; gap: 20px 40px; }
.videos > :first-child { grid-row: span 3; }
.videos > :first-child :deep(h3) { font-size: clamp(22px, 2.4vw, 30px); }
@media (max-width: 860px) { .videos { grid-template-columns: minmax(0, 1fr); } .videos > :first-child { grid-row: auto; margin-bottom: 12px; } }

.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 900px) { .grid-3 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .grid-3 { grid-template-columns: 1fr; } }

/* Banda de marcas */
.brand-band {
  position: relative;
  display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; align-items: center;
  padding: clamp(32px, 6vw, 72px);
  border-radius: var(--r-lg);
  background:
    radial-gradient(80% 120% at 100% 0%, rgba(139, 92, 246, 0.22), transparent 60%),
    radial-gradient(60% 90% at 0% 100%, rgba(255, 176, 87, 0.12), transparent 60%),
    var(--surface);
  box-shadow: inset 0 0 0 1px var(--line);
  overflow: hidden;
}
.bb-copy { display: grid; gap: 18px; justify-items: start; }
.bb-stats { margin: 0; display: grid; gap: 0; }
.bb-stats div { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 18px 0; border-top: 1px solid var(--line); }
.bb-stats div:first-child { border-top: 0; }
.bb-stats dt { color: var(--muted); font-size: 15px; }
.bb-stats dd { margin: 0; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.5rem, 2.6vw, 2rem); letter-spacing: -0.04em; }
.flags { font-family: var(--font-mono) !important; font-size: 1.1rem !important; letter-spacing: 0 !important; font-weight: 500 !important; }
@media (max-width: 860px) { .brand-band { grid-template-columns: 1fr; } }

/* Comunidad */
.social { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 20px; }
.soc {
  display: grid; gap: 10px; align-content: start;
  min-height: 200px; padding: 28px;
  border-radius: var(--r);
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--line);
  transition: box-shadow 250ms ease, transform 300ms var(--ease-out);
}
.soc strong { font-family: var(--font-display); font-size: 24px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.15; }
.soc .go { margin-top: auto; align-self: end; color: var(--muted); font-weight: 500; transition: color 200ms ease; }
.soc-big { background: radial-gradient(100% 120% at 0% 0%, rgba(139, 92, 246, 0.25), transparent 60%), var(--surface); }
.soc:active { transform: scale(0.99); }
@media (hover: hover) and (pointer: fine) {
  .soc:hover { box-shadow: inset 0 0 0 1px var(--line-strong); transform: translateY(-2px); }
  .soc:hover .go { color: var(--amber); }
}
@media (max-width: 860px) { .social { grid-template-columns: 1fr; } .soc { min-height: 0; } }

@media (max-width: 600px) {
  .hero-in { padding-top: 120px; }
  .hero-shade { background: linear-gradient(180deg, rgba(9, 8, 11, 0.55) 0%, rgba(9, 8, 11, 0.3) 35%, rgba(9, 8, 11, 0.85) 75%, var(--bg) 100%); }
  .stats { gap: 18px; flex: 1; justify-content: space-between; }
  .stats dd { font-size: 1.5rem; }
  .stats dt { font-size: 10px; letter-spacing: 0.04em; }
  .hero-in .display br { display: none; }
  .pause { position: absolute; right: var(--gutter); top: 84px; }
}
</style>
