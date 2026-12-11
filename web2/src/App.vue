<template>
  <a class="skip" href="#principal">Saltar al contenido</a>
  <SiteNav />
  <main id="principal" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<style scoped>
.skip {
  position: fixed; top: 10px; left: 10px; z-index: 100;
  padding: 10px 16px; border-radius: var(--r-pill);
  background: var(--amber); color: var(--amber-ink); font-weight: 600; font-size: 14px;
  transform: translateY(-160%);
}
.skip:focus-visible { transform: none; }
main:focus { outline: none; }
</style>
