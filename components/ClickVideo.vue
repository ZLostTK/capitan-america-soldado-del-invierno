<template>
  <div class="click-video">
    <video
      ref="el"
      class="swap-video"
      :src="mediaSrc"
      playsinline
      preload="metadata"
      @ended="onEnded"
    />
    <div v-if="!showVideo" class="swap-poster">
      <Pic :src="img" :alt="alt" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { onSlideEnter, onSlideLeave, useIsSlideActive, useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{ img: string; src: string; alt?: string; at?: number }>(), { at: 1 })
const el = ref<HTMLVideoElement | null>(null)
const ended = ref(false)
const { $clicks } = useSlideContext()
const active = useIsSlideActive()
const base = import.meta.env.BASE_URL || '/'
const mediaSrc = computed(() => base + props.src.replace(/^\//, ''))
const showVideo = computed(() => $clicks.value >= props.at)

function armGestureRetry() {
  const retry = () => {
    const v = el.value
    if (v && v.paused && !v.ended && active.value) v.play().catch(() => {})
  }
  window.addEventListener('pointerdown', retry, { once: true })
  window.addEventListener('keydown', retry, { once: true })
}

async function playFromStart() {
  const v = el.value
  if (!v || !active.value) return
  v.currentTime = 0
  ended.value = false
  try { await v.play() }
  catch { armGestureRetry() }
}

function stop() {
  const v = el.value
  if (!v) return
  v.pause()
  v.currentTime = 0
}

function onEnded() { ended.value = true }

watch($clicks, (now, before) => {
  if (!active.value) return
  if (props.at > 0 && now >= props.at && before < props.at) playFromStart()
  if (props.at > 0 && now < props.at && before >= props.at) stop()
})

onSlideEnter(() => {
  if (showVideo.value) playFromStart()
  else stop()
})

onSlideLeave(() => { stop() })
watch(active, (yes) => { if (yes && showVideo.value) playFromStart(); else if (!yes) stop() })
</script>

<style scoped>
.click-video { position: relative; width: 100%; height: 100%; }
.swap-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.swap-poster {
  position: absolute;
  inset: 0;
}
.swap-poster :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
