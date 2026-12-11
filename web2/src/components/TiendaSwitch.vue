<template>
  <div class="switch" role="radiogroup" aria-label="¿Desde dónde compras?">
    <span class="eyebrow">Compro desde</span>
    <button v-for="o in opciones" :key="o.v" type="button" role="radio" :aria-checked="tienda === o.v" :class="{ on: tienda === o.v }" @click="tienda = o.v">{{ o.t }}</button>
  </div>
</template>

<script setup>
import { useTienda } from '@/composables/useTienda'
const { tienda } = useTienda()
const opciones = [{ v: 'es', t: 'España' }, { v: 'latam', t: 'Latinoamérica' }]
</script>

<style scoped>
.switch { display: inline-flex; align-items: center; gap: 4px; padding: 4px 4px 4px 14px; border-radius: var(--r-pill); background: var(--surface); box-shadow: inset 0 0 0 1px var(--line); }
.switch .eyebrow { margin-right: 6px; font-size: 11px; }
button { height: 32px; padding: 0 14px; border: 0; border-radius: var(--r-pill); background: none; color: var(--muted); font-size: 14px; font-weight: 500; cursor: pointer; transition: background-color 200ms ease, color 200ms ease; }
button.on { background: var(--surface-2); color: var(--text); box-shadow: inset 0 0 0 1px var(--line-strong); }
</style>
