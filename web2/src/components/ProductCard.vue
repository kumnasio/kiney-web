<template>
  <article class="card" :class="{ fav }">
    <div class="media">
      <img v-if="p.imagen && !roto" :src="p.imagen" :alt="nombre" loading="lazy" decoding="async" @error="roto = true">
      <span v-else class="ph mono" aria-hidden="true">{{ etiqueta }}</span>
      <span v-if="fav" class="badge mono">Mi favorito</span>
    </div>
    <div class="body">
      <p class="eyebrow">{{ etiqueta }}</p>
      <h3>{{ nombre }}</h3>
      <p v-if="p.por_que" class="why">“{{ p.por_que }}”</p>
      <AmazonLink :producto="p" small class="cta" />
    </div>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import { esSi } from '@/composables/useHoja'
import AmazonLink from './AmazonLink.vue'

const props = defineProps({ p: Object })
const roto = ref(false)
const nombre = computed(() => props.p.modelo || props.p.nombre)
const etiqueta = computed(() => props.p.tipo || props.p.categoria || '')
const fav = computed(() => esSi(props.p.destacado))
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  border-radius: var(--r);
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--line);
  overflow: hidden;
  transition: box-shadow 250ms ease, transform 300ms var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .card:hover { box-shadow: inset 0 0 0 1px var(--line-strong); transform: translateY(-2px); }
}
.media {
  position: relative;
  aspect-ratio: 4 / 3;
  background: radial-gradient(120% 90% at 50% 110%, rgba(139, 92, 246, 0.18), transparent 60%), #f4f1ee;
  display: grid;
  place-items: center;
}
.media img { width: 78%; height: 78%; object-fit: contain; mix-blend-mode: multiply; }
.ph {
  width: 100%; height: 100%;
  display: grid; place-items: center;
  background: radial-gradient(90% 80% at 30% 20%, rgba(255, 176, 87, 0.14), transparent 60%), radial-gradient(90% 80% at 80% 100%, rgba(139, 92, 246, 0.22), transparent 60%), var(--surface-2);
  color: var(--dim);
  padding: 12px;
  text-align: center;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.badge {
  position: absolute; top: 12px; left: 12px;
  padding: 5px 10px; border-radius: var(--r-pill);
  background: var(--bg); color: var(--amber);
  font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em;
}
.body { display: flex; flex-direction: column; gap: 8px; padding: 20px; flex: 1; }
h3 { font-family: var(--font-display); font-size: 20px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.15; }
.why { color: var(--muted); font-size: 15px; line-height: 1.45; }
.cta { margin-top: auto; align-self: flex-start; }
.body > .cta { margin-top: 12px; }
.body > h3 + .cta { margin-top: auto; }
@media (max-width: 560px) {
  .card { flex-direction: row; }
  .media { width: 38%; flex: none; aspect-ratio: auto; min-height: 150px; }
  .body { padding: 16px; gap: 6px; }
  h3 { font-size: 17px; }
  .why { font-size: 14px; }
  .badge { top: 8px; left: 8px; font-size: 10px; padding: 4px 8px; }
}
</style>
