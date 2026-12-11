<template>
  <header class="page-head wrap">
    <p class="eyebrow hero-enter" style="--n: 0">Mi setup <span class="dot">·</span> {{ setup.length }} piezas</p>
    <h1 class="display hero-enter" style="--n: 1">Todo lo que uso, <br>sin rodeos.</h1>
    <p class="lead hero-enter" style="--n: 2">
      Mi mesa tal cual: lo que hay dentro del PC, lo que toco cada día y lo que os recomiendo
      cuando me preguntáis.
    </p>
    <TiendaSwitch v-if="hayLatam([...setup, ...reco])" class="hero-enter" style="--n: 3" />
  </header>

  <section class="wrap block" aria-label="Foto interactiva del setup">
    <div class="hero-enter" style="--n: 3">
      <SetupShowroom :items="setup" :foto="FOTO_SETUP" />
    </div>
  </section>

  <section v-for="(g, gi) in grupos" :key="g.id" class="wrap block" :aria-labelledby="`g-${g.id}`">
    <div class="section-head">
      <div v-reveal>
        <p class="eyebrow">{{ String(gi + 1).padStart(2, '0') }} <span class="dot">/</span> {{ g.eyebrow }}</p>
        <h2 :id="`g-${g.id}`" class="headline">{{ g.titulo }}</h2>
      </div>
    </div>
    <div class="grid-4">
      <ProductCard v-for="(p, i) in g.items" :key="p.modelo" :p="p" v-reveal="i * 50" />
    </div>
  </section>

  <section id="recomendaciones" class="wrap block" aria-labelledby="reco-title">
    <div class="section-head">
      <div v-reveal>
        <p class="eyebrow">{{ String(grupos.length + 1).padStart(2, '0') }} <span class="dot">/</span> Recomendaciones</p>
        <h2 id="reco-title" class="headline">Lo que os recomiendo.</h2>
      </div>
      <p class="lead" v-reveal="80">Cosas que he probado y que compraría otra vez. Mis favoritas van primero.</p>
    </div>

    <div class="filtros" role="group" aria-label="Filtrar por categoría">
      <button
        v-for="c in ['Todo', ...categorias]"
        :key="c"
        type="button"
        class="chip"
        :class="{ on: filtro === c }"
        :aria-pressed="filtro === c"
        @click="filtro = c"
      >{{ c }}</button>
    </div>

    <TransitionGroup name="lista" tag="div" class="grid-3">
      <ProductCard v-for="p in recoFiltradas" :key="p.categoria + p.nombre" :p="p" />
    </TransitionGroup>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useHoja, esSi } from '@/composables/useHoja'
import { useTienda } from '@/composables/useTienda'
import { FOTO_SETUP } from '@/data/fuentes'
import SetupShowroom from '@/components/SetupShowroom.vue'
import ProductCard from '@/components/ProductCard.vue'
import TiendaSwitch from '@/components/TiendaSwitch.vue'

const { filas: setup } = useHoja('setup')
const { filas: reco } = useHoja('recomendaciones')
const { hayLatam } = useTienda()

const SECCIONES = {
  pc: { eyebrow: 'Dentro del PC', titulo: 'El PC.' },
  perifericos: { eyebrow: 'Encima de la mesa', titulo: 'Periféricos.' }
}
const grupos = computed(() => {
  const ids = [...new Set(setup.value.map((p) => p.seccion))]
  return ids.map((id) => ({
    id,
    ...(SECCIONES[id] ?? { eyebrow: id, titulo: id }),
    items: setup.value.filter((p) => p.seccion === id)
  }))
})

const categorias = computed(() => [...new Set(reco.value.map((p) => p.categoria).filter(Boolean))])
const filtro = ref('Todo')
const recoFiltradas = computed(() =>
  reco.value
    .filter((p) => filtro.value === 'Todo' || p.categoria === filtro.value)
    .sort((a, b) => Number(esSi(b.destacado)) - Number(esSi(a.destacado)))
)
</script>

<style scoped>
.page-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; justify-items: start; padding-top: clamp(130px, 18vw, 190px); padding-bottom: 48px; }
.block { padding-block: clamp(40px, 6vw, 72px); }
.block:last-child { padding-bottom: 0; }

.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 1000px) { .grid-4 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) { .grid-3 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .grid-4, .grid-3 { grid-template-columns: 1fr; } }

.filtros { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
.chip {
  height: 40px; padding: 0 18px; border: 0; border-radius: var(--r-pill);
  background: var(--surface); color: var(--muted);
  box-shadow: inset 0 0 0 1px var(--line);
  font-size: 14px; font-weight: 500; cursor: pointer;
  transition: color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, transform 160ms var(--ease-out);
}
.chip.on { background: var(--text); color: var(--bg); box-shadow: none; }
.chip:active { transform: scale(0.97); }
@media (hover: hover) and (pointer: fine) { .chip:not(.on):hover { color: var(--text); } }

.lista-enter-active { transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out); }
.lista-enter-from { opacity: 0; transform: translateY(8px); }
.lista-leave-active { display: none; }

.hero-enter { animation: subir 900ms var(--ease-out) both; animation-delay: calc(var(--n) * 90ms + 100ms); }
@keyframes subir { from { opacity: 0; transform: translateY(24px); } }
@media (max-width: 600px) { .page-head .display br { display: none; } }
@media (prefers-reduced-motion: reduce) { .hero-enter { animation-name: aparecer; } @keyframes aparecer { from { opacity: 0; } } }
</style>
