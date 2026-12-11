<template>
  <header class="nav" :class="{ solid }">
    <nav class="bar" aria-label="Principal">
      <RouterLink to="/" class="logo" translate="no" aria-label="kiney, inicio">
        kiney<span class="star" aria-hidden="true">✦</span>
      </RouterLink>
      <ul>
        <li><RouterLink to="/setup">Setup</RouterLink></li>
        <li><RouterLink to="/#videos">Vídeos</RouterLink></li>
        <li><RouterLink to="/colabora" class="cta">Colabora</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const solid = ref(false)
const onScroll = () => { solid.value = window.scrollY > 24 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  padding: 14px var(--gutter);
  pointer-events: none;
}
.bar {
  pointer-events: auto;
  max-width: var(--max);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 8px 0 20px;
  border-radius: var(--r-pill);
  transition: background-color 300ms ease, box-shadow 300ms ease, backdrop-filter 300ms ease;
}
.solid .bar {
  background: rgba(18, 16, 22, 0.72);
  box-shadow: inset 0 0 0 1px var(--line), 0 10px 30px -10px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
}
.logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  letter-spacing: -0.05em;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.star { color: var(--amber); font-size: 14px; }
ul { display: flex; align-items: center; gap: 2px; list-style: none; margin: 0; padding: 0; }
ul a {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 14px;
  border-radius: var(--r-pill);
  font-size: 15px;
  font-weight: 500;
  color: var(--muted);
  transition: color 200ms ease, background-color 200ms ease;
}
ul a.router-link-exact-active:not([href*='#']) { color: var(--text); }
ul a.cta { color: var(--text); box-shadow: inset 0 0 0 1px var(--line-strong); margin-left: 6px; }
@media (hover: hover) and (pointer: fine) {
  ul a:hover { color: var(--text); background: rgba(244, 239, 233, 0.06); }
}
@media (max-width: 420px) {
  .bar { padding-left: 16px; }
  ul a { padding: 0 10px; font-size: 14px; }
}
</style>
