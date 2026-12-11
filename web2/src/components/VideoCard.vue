<template>
  <article class="video" :class="{ compact }">
    <div class="thumb">
      <iframe
        v-if="reproduciendo"
        :src="`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`"
        :title="v.titulo"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
      ></iframe>
      <button v-else type="button" class="play" :aria-label="`Reproducir: ${v.titulo}`" @click="reproduciendo = true">
        <img :src="miniatura" :alt="''" loading="lazy" decoding="async" @error="fallback">
        <span class="icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.6 8 5 3.2Z" fill="currentColor"/></svg></span>
        <span class="dur mono">{{ v.duracion }}</span>
      </button>
    </div>
    <div class="txt"><h3><a :href="`https://www.youtube.com/watch?v=${v.id}`" target="_blank" rel="noopener">{{ v.titulo }}</a></h3>
    <p class="meta mono">{{ fmt(v.visitas) }} visualizaciones</p></div>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import { fmt } from '@/data/canal'

const props = defineProps({ v: Object, compact: Boolean })
const reproduciendo = ref(false)
const miniatura = ref(`https://i.ytimg.com/vi/${props.v.id}/maxresdefault.jpg`)
const fallback = () => { miniatura.value = `https://i.ytimg.com/vi/${props.v.id}/hqdefault.jpg` }
</script>

<style scoped>
.video { display: grid; gap: 12px; align-content: start; }
.thumb { position: relative; aspect-ratio: 16 / 9; border-radius: var(--r); overflow: hidden; background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }
.thumb iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.play { position: absolute; inset: 0; padding: 0; border: 0; background: none; cursor: pointer; }
.play img { width: 100%; height: 100%; object-fit: cover; transition: transform 500ms var(--ease-out), filter 300ms ease; }
.icon {
  position: absolute; left: 50%; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px;
  display: grid; place-items: center; border-radius: 50%;
  background: rgba(9, 8, 11, 0.55); color: var(--text);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  box-shadow: inset 0 0 0 1px var(--line-strong);
  transition: transform 200ms var(--ease-out), background-color 200ms ease, color 200ms ease;
}
.icon svg { margin-left: 2px; }
.dur { position: absolute; right: 10px; bottom: 10px; padding: 3px 8px; border-radius: 6px; background: rgba(9, 8, 11, 0.75); font-size: 12px; }
.play:active .icon { transform: scale(0.94); }
@media (hover: hover) and (pointer: fine) {
  .play:hover img { transform: scale(1.03); }
  .play:hover .icon { background: var(--amber); color: var(--amber-ink); }
}
h3 { font-family: var(--font-display); font-size: 19px; font-weight: 600; line-height: 1.2; letter-spacing: -0.025em; }
h3 a:hover { text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 4px; }
.meta { font-size: 12px; color: var(--dim); }
.txt { display: grid; gap: 8px; align-content: start; }
.compact { grid-template-columns: 44% 1fr; gap: 16px; align-items: start; }
.compact h3 { font-size: 16px; }
.compact .icon { width: 40px; height: 40px; margin: -20px 0 0 -20px; }
.compact .icon svg { width: 14px; height: 14px; }
.compact .dur { font-size: 11px; right: 6px; bottom: 6px; }
</style>
