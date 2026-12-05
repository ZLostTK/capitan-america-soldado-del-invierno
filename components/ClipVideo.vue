<template>
  <div class="clip-shell" @click.stop="toggle">
    <video
      ref="el"
      class="clip-video"
      :src="mediaSrc"
      :poster="posterSrc"
      :data-still="still"
      playsinline
      preload="metadata"
      @ended="onEnded"
      @play="onPlay"
      @pause="onPause"
    />
    <div v-if="showPreview" class="clip-preview">
      <span class="play">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </span>
      <span class="label">{{ ended ? endedLabel : label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { onSlideEnter, onSlideLeave, useIsSlideActive, useSlideContext } from '@slidev/client'

const props = withDefaults(
  defineProps<{
    src: string
    poster?: string
    /** Segundo del clip que se usa como imagen fija (póster / capturas). */
    still?: number
    /** Número de v-click en el que arranca el video. */
    at?: number
    /** Texto de la vista previa. */
    label?: string
    /** Texto cuando el clip ya terminó. */
    endedLabel?: string
  }>(),
  {
    still: 0,
    at: 0,
    label: 'Preview · click to play',
    endedLabel: 'Watch again',
  },
)

const el = ref<HTMLVideoElement | null>(null)
const paused = ref(true)
const ended = ref(false)
const { $clicks } = useSlideContext()

const active = useIsSlideActive()
const showPreview = computed(() => paused.value || ended.value)

/* Antepone la base del build (/repo/ en GitHub Pages, / en desarrollo). */
const base = import.meta.env.BASE_URL || '/'
const mediaSrc = computed(() => base + props.src.replace(/^\//, ''))
const posterSrc = computed(() => (props.poster ? base + props.poster.replace(/^\//, '') : undefined))

function onPlay() {
  paused.value = false
  ended.value = false
}

function onPause() {
  paused.value = true
}

/* Si el navegador bloquea el audio automático, se reintenta con el
   primer gesto del usuario (el mismo click con el que se avanza). */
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
   (y no antes: antes se ve la vista previa). */
watch($clicks, (now, before) => {
  if (!active.value) return
  if (now >= props.at && before < props.at)
    playFromStart()
})

onMounted(() => {
  if (active.value && revealed()) playFromStart()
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

watch(active, (yes) => {
  const v = el.value
  if (!v) return
  if (yes) {
    if (revealed()) playFromStart()
  }
  else {
    v.pause()
  }
})

function onEnded() {
  const v = el.value
  if (!v) return
  v.pause()
  ended.value = true
}

function toggle() {
  const v = el.value
  if (!v) return
  if (v.paused) {
    if (v.ended || v.currentTime >= v.duration - 0.06) {
      ended.value = false
      v.currentTime = 0
    }
    v.play().catch(() => {})
  }
  else {
    v.pause()
  }
}
</script>

<style scoped>
.clip-shell {
  position: relative;
  width: 100%;
  aspect-ratio: 2.4 / 1;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 3px;
  overflow: hidden;
  background: #000;
  box-shadow: 0 26px 60px -30px rgba(0, 0, 0, 0.9);
  cursor: pointer;
}

.clip-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 0;
}

/* Vista previa: póster del propio clip + botón de play */
.clip-preview {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(58% 58% at 50% 46%, rgba(4, 7, 12, 0.06), rgba(4, 7, 12, 0.46) 100%),
    linear-gradient(180deg, rgba(4, 7, 12, 0.28), rgba(4, 7, 12, 0.05) 40%, rgba(4, 7, 12, 0.5));
  transition: background 0.25s ease;
}

.clip-shell:hover .clip-preview { background: rgba(4, 7, 12, 0.18); }

.clip-preview .play {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  background: rgba(5, 8, 14, 0.4);
  backdrop-filter: blur(4px);
  transition: transform 0.25s ease, background 0.25s ease;
}

.clip-shell:hover .play {
  transform: scale(1.06);
  background: rgba(194, 24, 43, 0.55);
}

.clip-preview .play svg {
  width: 24px;
  height: 24px;
  fill: #fff;
  margin-left: 3px;
}

.clip-preview .label {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(5, 8, 14, 0.66);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #dfe7f0;
}
</style>
