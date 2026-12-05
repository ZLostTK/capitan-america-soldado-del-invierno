<template>
  <nav class="lang-switch" aria-label="Idioma / Language">
    <a :href="enHref" :class="{ on: !isEs }" lang="en" @click.prevent.stop="go('en')">EN</a>
    <span class="sep">/</span>
    <a :href="esHref" :class="{ on: isEs }" lang="es" @click.prevent.stop="go('es')">ES</a>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

/* Cada idioma es un build distinto: / (inglés) y /es/ (español).
   En desarrollo son dos servidores: 3030 (EN) y 3031 (ES).
   Se conserva la diapositiva al cambiar de idioma usando el hash. */
const base = import.meta.env.BASE_URL || '/'
const isDev = import.meta.env.DEV
/* En producción cada idioma tiene su base (/ y /es/).
   En desarrollo el servidor español corre en el puerto 3031. */
const isEs = isDev
  ? (typeof window !== 'undefined' && window.location.port === '3031')
  : base.includes('/es/')
const root = isEs ? base.replace(/es\/$/, '') : base

const hash = ref('')
const enHref = ref(root)
const esHref = ref(root + 'es/')

function targets() {
  const hashNow = typeof window !== 'undefined' ? window.location.hash : ''
  hash.value = hashNow
  if (isDev) {
    const host = window.location.hostname || 'localhost'
    return { en: `http://${host}:3030/${hashNow}`, es: `http://${host}:3031/${hashNow}` }
  }
  return { en: root + hashNow, es: root + 'es/' + hashNow }
}

function refresh() {
  const t = targets()
  enHref.value = t.en
  esHref.value = t.es
}

/* Slidev usa el click para avanzar la diapositiva y cancela la navegación
   por defecto del enlace; por eso navegamos explícitamente. */
function go(lang: 'en' | 'es') {
  const t = targets()
  const url = lang === 'es' ? t.es : t.en
  if (url === window.location.href) return
  window.location.assign(url)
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
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 13px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  background: rgba(5, 8, 14, 0.78);
  backdrop-filter: blur(6px);
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.16em;
  line-height: 1;
  cursor: pointer;
}

.lang-switch a {
  color: #7f8d9d;
  text-decoration: none;
  padding: 3px 4px;
  transition: color 0.2s ease;
  cursor: pointer;
}

.lang-switch a:hover { color: #E0455C; }
.lang-switch a.on { color: #ffffff; }
.lang-switch .sep { color: #46525f; }

@media print {
  .lang-switch { display: none !important; }
}
</style>
