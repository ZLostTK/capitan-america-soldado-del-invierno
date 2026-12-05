<template>
  <video
    ref="el"
    class="clip-video"
    :src="mediaSrc"
    :poster="posterSrc"
    :data-still="still"
    playsinline
    preload="metadata"
    @ended="onEnded"
    @click="toggle"
  />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onSlideEnter, onSlideLeave, useSlideContext } from '@slidev/client'

const props = withDefaults(
  defineProps<{
    src: string
    poster?: string
    /** Segundo del clip que se usa como imagen fija (póster / capturas). */
    still?: number
    /** Número de v-click en el que aparece el video: ahí arranca. */
    at?: number
  }>(),
  { still: 0, at: 0 },
)

const el = ref<HTMLVideoElement | null>(null)

/* Antepone la base del build (/repo/ en GitHub Pages, / en desarrollo). */
const base = import.meta.env.BASE_URL || '/'
const mediaSrc = computed(() => base + props.src.replace(/^\//, ''))
const posterSrc = computed(() => (props.poster ? base + props.poster.replace(/^\//, '') : undefined))
const { $clicks } = useSlideContext()

/* Si el navegador bloquea el audio automático, se reintenta con el
   primer gesto del usuario (el mismo click con el que se avanza). */
function armGestureRetry() {
  const retry = () => {
    const v = el.value
    if (v && v.paused && !v.ended) v.play().catch(() => {})
  }
  window.addEventListener('pointerdown', retry, { once: true })
  window.addEventListener('keydown', retry, { once: true })
}

async function playFromStart() {
  const v = el.value
  if (!v) return
  v.currentTime = 0
  try {
    await v.play()
  }
  catch {
    armGestureRetry()
  }
}

function revealed() {
  return $clicks.value >= props.at
}

/* Se reproduce justo cuando el v-click del video se activa
   (y no antes, aunque la diapositiva ya esté en pantalla). */
watch($clicks, (now, before) => {
  if (now >= props.at && before < props.at)
    playFromStart()
})

onSlideEnter(() => {
  if (revealed())
    playFromStart()
  else
    el.value?.pause()
})

onSlideLeave(() => {
  el.value?.pause()
})

function onEnded() {
  const v = el.value
  if (!v) return
  v.pause()
  // Se queda en el último fotograma; se reproduce una sola vez.
}

function toggle() {
  const v = el.value
  if (!v) return
  if (v.paused) {
    if (v.ended || v.currentTime >= v.duration - 0.06) v.currentTime = 0
    v.play().catch(() => {})
  }
  else {
    v.pause()
  }
}
</script>

<style scoped>
.clip-video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 2.4 / 1;
  object-fit: cover;
  background: #000;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 3px;
  box-shadow: 0 26px 60px -30px rgba(0, 0, 0, 0.9);
  cursor: pointer;
}
</style>
