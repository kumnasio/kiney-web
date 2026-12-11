<template>
  <a
    v-if="valido"
    class="btn btn-primary"
    :class="{ 'btn-sm': small }"
    :href="url"
    target="_blank"
    rel="sponsored noopener"
    :aria-label="`Ver ${nombre} en Amazon (se abre en otra pestaña)`"
  >
    Ver en Amazon
    <svg class="arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 10 10 4M5 4h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </a>
  <span v-else class="btn btn-ghost pronto" :class="{ 'btn-sm': small }">Enlace pronto</span>
</template>

<script setup>
import { computed } from 'vue'
import { useTienda, enlaceValido } from '@/composables/useTienda'

const props = defineProps({ producto: Object, small: Boolean })
const { enlace } = useTienda()
const url = computed(() => enlace(props.producto))
const valido = computed(() => enlaceValido(url.value))
const nombre = computed(() => props.producto.modelo || props.producto.nombre)
</script>

<style scoped>
.pronto { color: var(--dim); cursor: default; }
.pronto:active { transform: none; }
</style>
