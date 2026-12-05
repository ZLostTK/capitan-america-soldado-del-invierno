<template>
  <video
    v-if="!audioOnly"
    ref="el"
    class="slide-media"
    :class="{ bg }"
    :src="mediaSrc"
    :poster="posterSrc"
    playsinline
    :muted="muted"
    :loop="loop"
    preload="metadata"
  />
  <audio v-else ref="el" :src="mediaSrc" :loop="loop" preload="metadata" />
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onSlideEnter, onSlideLeave, useIsSlideActive } from '@slidev/client'

const props = withDefaults(defineProps<{
  src: string
  poster?: string
  bg?: boolean
  muted?: boolean
  loop?: boolean
  audioOnly?: boolean
}>(), {
  bg: false,
  muted: false,
  loop: false,
  audioOnly: false,
})

const el = ref<HTMLMediaElement | null>(null)
const active = useIsSlideActive()
const base = import.meta.env.BASE_URL || '/'
const mediaSrc = computed(() => base + props.src.replace(/^\//, ''))
const posterSrc = computed(() => (props.poster ? base + props.poster.replace(/^\//, '') : undefined))

async function play() {
  const m = el.value
  if (!m || !active.value) return
  try {
    m.currentTime = 0
    await m.play()
  }
  catch {
    // Autoplay with sound can be blocked; retry on first user gesture.
    if (!props.muted) {
      const retry = () => { if (m.paused && active.value) m.play().catch(() => {}) }
      window.addEventListener('pointerdown', retry, { once: true })
      window.addEventListener('keydown', retry, { once: true })
    }
  }
}

function stop() {
  const m = el.value
  if (!m) return
  m.pause()
  m.currentTime = 0
}

onSlideEnter(() => { play() })
onSlideLeave(() => { stop() })
watch(active, (yes) => { if (yes) play(); else stop() })
</script>

<style scoped>
.slide-media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.slide-media.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
