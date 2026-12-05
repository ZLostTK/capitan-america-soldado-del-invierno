<template>
  <img :src="fullSrc" :alt="alt" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ src: string, alt?: string }>()

/* Antepone la base del build (/repo/ en GitHub Pages, / en desarrollo). */
const fullSrc = computed(() => {
  const base = import.meta.env.BASE_URL || '/'
  return base + props.src.replace(/^\//, '')
})
</script>
