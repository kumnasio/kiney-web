<template>
  <footer class="footer">
    <div class="wrap grid">
      <div class="brand">
        <p class="logo" translate="no">kiney<span aria-hidden="true">✦</span></p>
        <p class="muted">Setups, PC gaming y periféricos, probados en mi mesa.</p>
        <a class="mail" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
      </div>
      <ul class="links" aria-label="Redes">
        <li v-for="r in REDES" :key="r.nombre"><a :href="r.url" target="_blank" rel="noopener">{{ r.nombre }} <span class="mono">{{ r.usuario }}</span></a></li>
      </ul>
      <ul class="links" aria-label="Páginas">
        <li><RouterLink to="/setup">Mi setup</RouterLink></li>
        <li><RouterLink to="/setup#recomendaciones">Recomendaciones</RouterLink></li>
        <li><RouterLink to="/colabora">Colaboraciones</RouterLink></li>
      </ul>
    </div>
    <div class="wrap legal">
      <p>
        Como afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos
        aplicables. A ti no te cuesta nada más y me ayuda a seguir haciendo vídeos.
      </p>
      <p>Esta web no usa cookies ni te rastrea. Amazon y YouTube aplican sus propias políticas cuando sales a sus webs o reproduces un vídeo.</p>
      <p>© {{ year }} <span translate="no">kiney</span></p>
    </div>
  </footer>
</template>

<script setup>
import { EMAIL, REDES } from '@/data/canal'
const year = new Date().getFullYear()
</script>

<style scoped>
.footer { border-top: 1px solid var(--line); padding-block: 64px 40px; margin-top: var(--section); }
.grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; }
.brand { display: grid; gap: 10px; align-content: start; }
.logo { font-family: var(--font-display); font-weight: 700; font-size: 32px; letter-spacing: -0.05em; }
.logo span { color: var(--amber); font-size: 18px; margin-left: 4px; }
.muted { color: var(--muted); }
.mail { color: var(--text); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 4px; width: fit-content; }
.links { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; align-content: start; }
.links a { color: var(--muted); transition: color 200ms ease; }
.links .mono { font-size: 12px; color: var(--dim); margin-left: 4px; }
@media (hover: hover) { .links a:hover, .mail:hover { color: var(--text); } }
.legal { margin-top: 56px; display: grid; gap: 8px; font-size: 13px; color: var(--dim); }
.legal p { max-width: 760px; }
@media (max-width: 760px) { .grid { grid-template-columns: 1fr 1fr; } .brand { grid-column: 1 / -1; } }
</style>
