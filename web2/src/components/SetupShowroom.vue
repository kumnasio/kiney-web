<template>
  <div class="showroom" ref="raiz" @keydown.esc="cerrar">
    <figure class="frame" :style="{ '--ar': `${foto.ancho} / ${foto.alto}` }">
      <div class="stage">
      <img :src="foto.src" :alt="foto.alt" :width="foto.ancho" :height="foto.alto" decoding="async" @click="cerrar">
      <div class="glow" aria-hidden="true"></div>

      <button
        v-for="(h, i) in puntos"
        :key="h.id"
        type="button"
        class="hotspot"
        :class="{ on: activo === h.id }"
        :style="{ left: h.x + '%', top: h.y + '%', '--i': i }"
        :aria-expanded="activo === h.id"
        :aria-controls="`ficha-${h.id}`"
        :aria-label="`${h.titulo}: ver qué es`"
        @click.stop="alternar(h.id)"
      >
        <span class="ring" aria-hidden="true"></span>
        <span class="core" aria-hidden="true">{{ i + 1 }}</span>
      </button>

      <Transition name="pop">
        <div
          v-if="actual"
          :id="`ficha-${actual.id}`"
          class="ficha"
          :class="[actual.x > 55 ? 'izq' : 'der', actual.y > 55 ? 'arriba' : 'abajo']"
          :style="{ left: actual.x + '%', top: actual.y + '%' }"
          role="dialog"
          :aria-label="actual.titulo"
        >
          <FichaContenido :punto="actual" @cerrar="cerrar" />
        </div>
      </Transition>
      </div>
    </figure>

    <!-- En móvil la ficha va debajo de la foto, a ancho completo -->
    <Transition name="pop">
      <div v-if="actual" class="ficha-movil" role="region" :aria-label="actual.titulo">
        <FichaContenido :punto="actual" @cerrar="cerrar" />
      </div>
    </Transition>

    <div class="chips" role="list" aria-label="Lo que hay en la mesa">
      <button
        v-for="(h, i) in puntos"
        :key="h.id"
        type="button"
        role="listitem"
        class="chip"
        :class="{ on: activo === h.id }"
        :aria-pressed="activo === h.id"
        @click="alternar(h.id)"
      >
        <span class="n mono">{{ String(i + 1).padStart(2, '0') }}</span>{{ h.titulo }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount, h as hRender } from 'vue'
import AmazonLink from './AmazonLink.vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  foto: { type: Object, required: true }
})

const NOMBRES_SECCION = { pc: 'El PC', perifericos: 'Periféricos' }

// Agrupa las filas por posición: varias piezas en el mismo punto (p. ej. el PC) comparten ficha
const puntos = computed(() => {
  const mapa = new Map()
  for (const p of props.items) {
    const x = parseFloat(String(p.x).replace(',', '.'))
    const y = parseFloat(String(p.y).replace(',', '.'))
    if (Number.isNaN(x) || Number.isNaN(y)) continue
    const id = `${x}-${y}`.replace(/\./g, '_')
    if (!mapa.has(id)) mapa.set(id, { id, x, y, items: [] })
    mapa.get(id).items.push(p)
  }
  return [...mapa.values()]
    .map((g) => ({
      ...g,
      titulo: g.items.length === 1 ? g.items[0].tipo : (NOMBRES_SECCION[g.items[0].seccion] ?? g.items[0].tipo)
    }))
    .sort((a, b) => a.x - b.x)
})

const activo = ref(null)
const actual = computed(() => puntos.value.find((p) => p.id === activo.value))
const alternar = (id) => { activo.value = activo.value === id ? null : id }
const cerrar = () => { activo.value = null }

// Cerrar al pulsar fuera
const raiz = ref(null)
const fuera = (e) => { if (raiz.value && !raiz.value.contains(e.target)) cerrar() }
onMounted(() => document.addEventListener('pointerdown', fuera))
onBeforeUnmount(() => document.removeEventListener('pointerdown', fuera))

// Contenido de la ficha (compartido entre la versión flotante y la de móvil)
const FichaContenido = (p, { emit }) => {
  const { punto } = p
  return hRender('div', { class: 'ficha-in' }, [
    hRender('div', { class: 'ficha-head' }, [
      hRender('p', { class: 'eyebrow' }, punto.items.length > 1 ? `${punto.titulo} · ${punto.items.length} piezas` : punto.titulo),
      hRender('button', { type: 'button', class: 'x', 'aria-label': 'Cerrar', onClick: () => emit('cerrar') }, '×')
    ]),
    hRender('ul', { class: 'ficha-list' }, punto.items.map((it) =>
      hRender('li', { key: it.modelo }, [
        hRender('div', { class: 'txt' }, [
          punto.items.length > 1 ? hRender('span', { class: 'tipo' }, it.tipo) : null,
          hRender('strong', null, it.modelo),
          it.por_que ? hRender('span', { class: 'why' }, it.por_que) : null
        ]),
        hRender(AmazonLink, { producto: it, small: true })
      ])
    ))
  ])
}
FichaContenido.props = ['punto']
FichaContenido.emits = ['cerrar']
</script>

<style scoped>
.showroom { position: relative; }

.frame {
  position: relative;
  margin: 0;
  border-radius: var(--r-lg);
  overflow: hidden;
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--line);
  isolation: isolate;
}
.frame { aspect-ratio: var(--ar); }
.stage { position: absolute; top: 0; left: 50%; height: 100%; aspect-ratio: var(--ar); transform: translateX(-50%); }
.stage img { width: 100%; height: 100%; object-fit: cover; }
.glow {
  position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, transparent 60%, rgba(9, 8, 11, 0.55));
}

/* Puntos */
.hotspot {
  position: absolute;
  width: 44px; height: 44px;
  margin: -22px 0 0 -22px;
  border: 0; padding: 0; background: none;
  display: grid; place-items: center;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
}
.core {
  position: relative; z-index: 1;
  width: 26px; height: 26px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--amber); color: var(--amber-ink);
  font: 600 12px/1 var(--font-mono);
  box-shadow: 0 0 0 4px rgba(255, 176, 87, 0.25), 0 6px 18px rgba(0, 0, 0, 0.5);
  transition: transform 200ms var(--ease-out), box-shadow 200ms ease;
}
.ring {
  position: absolute; inset: 9px; border-radius: 50%;
  border: 1.5px solid var(--amber);
  animation: latido 2.4s var(--ease-out) infinite;
  animation-delay: calc(var(--i) * 300ms);
}
.hotspot.on .core { transform: scale(1.15); box-shadow: 0 0 0 6px rgba(255, 176, 87, 0.35), 0 6px 18px rgba(0, 0, 0, 0.5); }
.hotspot.on .ring { animation: none; opacity: 0; }
.hotspot:active .core { transform: scale(0.92); }
@media (hover: hover) and (pointer: fine) { .hotspot:hover .core { transform: scale(1.12); } }

@keyframes latido {
  0% { transform: scale(0.8); opacity: 0.9; }
  70%, 100% { transform: scale(1.9); opacity: 0; }
}

/* Ficha flotante (escritorio) */
.ficha {
  position: absolute; z-index: 3;
  width: min(340px, 42%);
  --dx: 28px; --dy: -24px;
  transform: translate(var(--dx), var(--dy));
}
.ficha.izq { --dx: calc(-100% - 28px); }
.ficha.arriba { --dy: calc(-100% + 24px); }
.ficha, .ficha-movil {
  border-radius: var(--r);
  background: rgba(18, 16, 22, 0.86);
  backdrop-filter: blur(20px) saturate(1.4);
  -webkit-backdrop-filter: blur(20px) saturate(1.4);
  box-shadow: inset 0 0 0 1px var(--line-strong), 0 24px 60px -12px rgba(0, 0, 0, 0.7);
}
.ficha-movil { display: none; margin-top: 12px; }

:deep(.ficha-in) { padding: 16px 16px 14px; display: grid; gap: 10px; }
:deep(.ficha-head) { display: flex; align-items: center; justify-content: space-between; }
:deep(.x) {
  width: 32px; height: 32px; margin: -6px -6px -6px 0;
  border: 0; border-radius: 50%; background: none; color: var(--muted);
  font-size: 22px; line-height: 1; cursor: pointer;
}
:deep(.x:hover) { color: var(--text); background: rgba(244, 239, 233, 0.06); }
:deep(.ficha-list) { list-style: none; margin: 0; padding: 0; display: grid; }
:deep(.ficha-list li) {
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  padding: 10px 0; border-top: 1px solid var(--line);
}
:deep(.ficha-list li:first-child) { border-top: 0; padding-top: 2px; }
:deep(.ficha-list .btn) { flex: none; }
:deep(.txt) { display: grid; gap: 2px; min-width: 0; }
:deep(.tipo) { font: 500 11px/1.3 var(--font-mono); text-transform: uppercase; letter-spacing: 0.06em; color: var(--dim); }
:deep(.txt strong) { font-weight: 600; font-size: 15px; line-height: 1.25; letter-spacing: -0.015em; }
:deep(.why) { font-size: 13px; color: var(--muted); line-height: 1.4; }

/* Animación de la ficha: crece desde el punto */
.pop-enter-active { transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out); }
.pop-leave-active { transition: opacity 140ms ease, transform 140ms ease; }
.ficha.pop-enter-from, .ficha.pop-leave-to { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.96); }
.ficha-movil.pop-enter-from, .ficha-movil.pop-leave-to { opacity: 0; transform: translateY(-6px); }
.ficha { transform-origin: left top; }
.ficha.izq { transform-origin: right top; }

/* Chips: alternativa accesible y leyenda */
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.chip {
  display: inline-flex; align-items: center; gap: 8px;
  height: 40px; padding: 0 16px 0 12px;
  border: 0; border-radius: var(--r-pill);
  background: var(--surface); color: var(--muted);
  box-shadow: inset 0 0 0 1px var(--line);
  font-size: 14px; font-weight: 500; cursor: pointer;
  transition: color 200ms ease, box-shadow 200ms ease, background-color 200ms ease, transform 160ms var(--ease-out);
}
.chip .n { font-size: 11px; color: var(--dim); }
.chip.on { color: var(--text); box-shadow: inset 0 0 0 1px var(--amber); }
.chip.on .n { color: var(--amber); }
.chip:active { transform: scale(0.97); }
@media (hover: hover) and (pointer: fine) { .chip:hover { color: var(--text); } }

@media (max-width: 760px) {
  .frame { border-radius: var(--r); aspect-ratio: 4 / 3.4; }
  .stage { transform: translateX(-53%); }
  .ficha { display: none; }
  .ficha-movil { display: block; }
  .hotspot { width: 40px; height: 40px; margin: -20px 0 0 -20px; }
  .core { width: 22px; height: 22px; font-size: 11px; }
  .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); }
  .chips::-webkit-scrollbar { display: none; }
  .chip { flex: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ring { animation: none; opacity: 0.5; transform: scale(1.3); }
}
</style>
