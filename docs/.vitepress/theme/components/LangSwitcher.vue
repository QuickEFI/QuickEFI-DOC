<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData } from 'vitepress'

const LANGS = [
  { key: 'root', prefix: '', short: '中', label: '简体中文' },
  { key: 'zh-TW', prefix: 'zh-TW', short: '繁', label: '繁體中文' },
  { key: 'en', prefix: 'en', short: 'EN', label: 'English' },
  { key: 'ja', prefix: 'ja', short: '日', label: '日本語' },
  { key: 'ko', prefix: 'ko', short: '한', label: '한국어' },
  { key: 'fr', prefix: 'fr', short: 'FR', label: 'Français' },
  { key: 'de', prefix: 'de', short: 'DE', label: 'Deutsch' },
  { key: 'it', prefix: 'it', short: 'IT', label: 'Italiano' },
  { key: 'es', prefix: 'es', short: 'ES', label: 'Español' },
  { key: 'pt', prefix: 'pt', short: 'PT', label: 'Português' },
  { key: 'ru', prefix: 'ru', short: 'RU', label: 'Русский' },
  { key: 'ar', prefix: 'ar', short: 'ع', label: 'العربية' },
]

const { page, localeIndex } = useData()

const currentKey = computed(() =>
  localeIndex.value === 'root' ? 'root' : String(localeIndex.value),
)

const current = computed(
  () => LANGS.find((item) => item.key === currentKey.value) ?? LANGS[0],
)

const open = ref(false)
const root = ref<HTMLElement | null>(null)

function restPath(): string {
  const relative = page.value.relativePath
  const prefix = current.value.prefix
  const withoutPrefix =
    prefix && relative.startsWith(prefix + '/')
      ? relative.slice(prefix.length + 1)
      : relative
  return withoutPrefix.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
}

function hrefFor(item: (typeof LANGS)[number]): string {
  const rest = restPath()
  if (!rest) return item.prefix ? `/${item.prefix}/` : '/'
  return `/${item.prefix ? item.prefix + '/' : ''}${rest}`
}

function select(item: (typeof LANGS)[number]) {
  try {
    localStorage.setItem('quickefi-lang', item.key)
  } catch {
    // 隐私模式下无法写入，只影响下次访问的自动跳转。
  }
  open.value = false
}

function onPointerDown(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) open.value = false
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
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
  <div v-if="!page.isNotFound" ref="root" class="lang-switcher">
    <button
      class="lang-button"
      type="button"
      aria-haspopup="menu"
      aria-label="Change language"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="vpi-languages lang-icon" aria-hidden="true" />
      <span class="lang-short">{{ current.short }}</span>
      <span class="vpi-chevron-down lang-chevron" aria-hidden="true" />
    </button>
    <div v-if="open" class="lang-menu" role="menu" aria-label="Change language">
      <a
        v-for="item in LANGS"
        :key="item.key"
        :href="hrefFor(item)"
        role="menuitem"
        :class="{ active: item.key === currentKey }"
        :lang="item.prefix || 'zh-CN'"
        @click="select(item)"
      >
        <span>{{ item.label }}</span>
        <span v-if="item.key === currentKey" class="vpi-check lang-check" aria-hidden="true" />
      </a>
    </div>
  </div>
</template>

<style scoped>
.lang-switcher {
  position: relative;
  display: flex;
  align-items: center;
  margin-inline-start: 8px;
}

.lang-button {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 10px;
  border-radius: 8px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
  transition: background-color 0.2s;
}

.lang-button:hover {
  background-color: var(--vp-c-bg-soft);
}

.lang-icon {
  font-size: 18px;
}

.lang-chevron {
  font-size: 12px;
  opacity: 0.7;
  transition: transform 0.2s ease;
}

.lang-button[aria-expanded='true'] .lang-chevron {
  transform: rotate(180deg);
}

.lang-menu {
  position: absolute;
  top: calc(100% + 6px);
  inset-inline-end: 0;
  z-index: 60;
  min-width: 190px;
  max-height: min(70vh, 480px);
  overflow-y: auto;
  padding: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-3);
}

.lang-menu a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.lang-menu a:hover {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.lang-menu a.active {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.lang-check {
  font-size: 14px;
}

@media (max-width: 767px) {
  .lang-switcher {
    display: none;
  }
}
</style>
