<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData } from 'vitepress'

const WINDOWS = 'https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip'
const MACOS = 'https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip'
const LINUX = 'https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz'

const COPY: Record<string, { download: string; menu: string; all: string; docs: string; showcase: string }> = {
  'zh-CN': { download: '下载 Win X64', menu: '选择下载平台', all: '全部下载与说明', docs: '使用文档', showcase: '成功案例' },
  'zh-TW': { download: '下載 Win X64', menu: '選擇下載平台', all: '全部下載與說明', docs: '使用文件', showcase: '成功案例' },
  'en-US': { download: 'Download Win x64', menu: 'Choose a platform', all: 'All downloads', docs: 'Documentation', showcase: 'Showcase' },
  'ja-JP': { download: 'Win x64 をダウンロード', menu: 'プラットフォームを選択', all: 'すべてのダウンロード', docs: 'ドキュメント', showcase: '導入事例' },
  'ko-KR': { download: 'Win x64 다운로드', menu: '플랫폼 선택', all: '모든 다운로드', docs: '문서', showcase: '성공 사례' },
  'fr-FR': { download: 'Télécharger Win x64', menu: 'Choisir une plateforme', all: 'Tous les téléchargements', docs: 'Documentation', showcase: 'Réalisations' },
  'de-DE': { download: 'Win x64 herunterladen', menu: 'Plattform wählen', all: 'Alle Downloads', docs: 'Dokumentation', showcase: 'Erfolgsgeschichten' },
  'it-IT': { download: 'Scarica Win x64', menu: 'Scegli una piattaforma', all: 'Tutti i download', docs: 'Documentazione', showcase: 'Casi reali' },
  'es-ES': { download: 'Descargar Win x64', menu: 'Elegir plataforma', all: 'Todas las descargas', docs: 'Documentación', showcase: 'Casos de éxito' },
  'pt-BR': { download: 'Baixar Win x64', menu: 'Escolher plataforma', all: 'Todos os downloads', docs: 'Documentação', showcase: 'Casos de sucesso' },
  'ru-RU': { download: 'Скачать Win x64', menu: 'Выберите платформу', all: 'Все загрузки', docs: 'Документация', showcase: 'Примеры' },
  'ar-SA': { download: 'تنزيل Win x64', menu: 'اختر المنصة', all: 'كل التنزيلات', docs: 'المستندات', showcase: 'نماذج ناجحة' },
}

const PREFIX: Record<string, string> = {
  'zh-CN': '',
  'zh-TW': '/zh-TW',
  'en-US': '/en',
  'ja-JP': '/ja',
  'ko-KR': '/ko',
  'fr-FR': '/fr',
  'de-DE': '/de',
  'it-IT': '/it',
  'es-ES': '/es',
  'pt-BR': '/pt',
  'ru-RU': '/ru',
  'ar-SA': '/ar',
}

const { lang } = useData()
const copy = computed(() => COPY[lang.value] ?? COPY['zh-CN'])
const prefix = computed(() => PREFIX[lang.value] ?? '')

const open = ref(false)
const menuUp = ref(false)
const root = ref<HTMLElement | null>(null)

function toggle() {
  if (!open.value && root.value) {
    const rect = root.value.getBoundingClientRect()
    menuUp.value = window.innerHeight - rect.bottom < 240
  }
  open.value = !open.value
}

function close() {
  open.value = false
}

function onPointerDown(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) close()
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('mousedown', onPointerDown)
  document.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onPointerDown)
  document.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div class="home-actions">
    <div ref="root" class="download-split">
      <a class="download-main" :href="WINDOWS">{{ copy.download }}</a>
      <button
        class="download-toggle"
        type="button"
        :aria-label="copy.menu"
        aria-haspopup="menu"
        :aria-expanded="open"
        @click="toggle"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="M2.2 4.4 6 8.2l3.8-3.8"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <div v-if="open" class="download-menu" :class="{ up: menuUp }" role="menu" :aria-label="copy.menu">
        <a :href="WINDOWS" role="menuitem" @click="close">
          <span>Windows x64</span><code>.zip</code>
        </a>
        <a :href="MACOS" role="menuitem" @click="close">
          <span>macOS Universal</span><code>.zip</code>
        </a>
        <a :href="LINUX" role="menuitem" @click="close">
          <span>Linux x64</span><code>.tar.gz</code>
        </a>
        <a class="download-all" :href="`${prefix}/downloads`" role="menuitem" @click="close">
          {{ copy.all }}
        </a>
      </div>
    </div>
    <a class="hero-button alt" :href="`${prefix}/guide/`">{{ copy.docs }}</a>
    <a class="hero-button alt" :href="`${prefix}/showcase`">{{ copy.showcase }}</a>
  </div>
</template>

<style scoped>
.home-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-top: 32px;
}

.download-split {
  position: relative;
  display: inline-flex;
}

.download-main,
.download-toggle,
.hero-button {
  display: inline-flex;
  align-items: center;
  height: 40px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    color 0.25s;
}

.download-main {
  padding: 0 16px 0 20px;
  border: 1px solid var(--vp-button-brand-border);
  border-start-start-radius: 20px;
  border-end-start-radius: 20px;
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}

.download-toggle {
  padding: 0 12px;
  border: 1px solid var(--vp-button-brand-border);
  border-inline-start: 1px solid rgb(255 255 255 / 30%);
  border-start-end-radius: 20px;
  border-end-end-radius: 20px;
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  cursor: pointer;
}

.download-main:hover,
.download-toggle:hover {
  border-color: var(--vp-button-brand-hover-border);
  background-color: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}

.download-toggle svg {
  transition: transform 0.2s ease;
}

.download-toggle[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

.hero-button.alt {
  padding: 0 20px;
  border: 1px solid var(--vp-button-alt-border);
  border-radius: 20px;
  background-color: var(--vp-button-alt-bg);
  color: var(--vp-button-alt-text);
}

.hero-button.alt:hover {
  border-color: var(--vp-button-alt-hover-border);
  background-color: var(--vp-button-alt-hover-bg);
  color: var(--vp-button-alt-hover-text);
}

.download-menu {
  position: absolute;
  top: calc(100% + 8px);
  inset-inline-start: 0;
  z-index: 40;
  min-width: 260px;
  max-width: calc(100vw - 48px);
  padding: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-3);
}

.download-menu.up {
  top: auto;
  bottom: calc(100% + 8px);
}

.download-menu a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.download-menu a:hover {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.download-menu code {
  font-size: 12px;
  color: var(--vp-c-text-3);
  background: none;
  padding: 0;
}

.download-menu .download-all {
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--vp-c-divider);
  border-radius: 0 0 8px 8px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .home-actions {
    gap: 10px;
  }

  .download-menu {
    min-width: 232px;
  }
}
</style>
