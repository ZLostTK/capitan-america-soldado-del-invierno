<template>
  <nav class="lang-switch" aria-label="Idioma / Language">
    <a :href="enHref" :class="{ on: !isEs }" lang="en">EN</a>
    <span class="sep">/</span>
    <a :href="esHref" :class="{ on: isEs }" lang="es">ES</a>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

/* Cada idioma es un build distinto: / (inglés) y /es/ (español).
   Se conserva la diapositiva al cambiar de idioma usando el hash. */
const base = import.meta.env.BASE_URL || '/'
const isEs = base.includes('/es/')
const root = isEs ? base.replace(/es\/$/, '') : base

const hash = ref('')
const sync = () => { hash.value = typeof window !== 'undefined' ? window.location.hash : '' }

const enHref = ref(root)
const esHref = ref(root + 'es/')

function refresh() {
  sync()
  enHref.value = root + hash.value
  esHref.value = root + 'es/' + hash.value
}

onMounted(() => {
  refresh()
  window.addEventListener('hashchange', refresh)
})
onUnmounted(() => window.removeEventListener('hashchange', refresh))
</script>

<style scoped>
.lang-switch {
  position: fixed;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(5, 8, 14, 0.72);
  backdrop-filter: blur(6px);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  line-height: 1;
}

.lang-switch a {
  color: #7f8d9d;
  text-decoration: none;
  padding: 2px 3px;
  transition: color 0.2s ease;
}

.lang-switch a:hover { color: #E0455C; }
.lang-switch a.on { color: #ffffff; }
.lang-switch .sep { color: #46525f; }

@media print {
  .lang-switch { display: none !important; }
}
</style>
