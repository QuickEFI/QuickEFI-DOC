import { defineConfig } from 'vitepress'
import { SITE_LOCALES, SIDEBAR_GROUPS, withPrefix } from './i18n.mjs'

const base = '/'

// 首次访问时按浏览器语言跳到对应译文；用户手动切换后记住选择。
const LANGUAGE_DETECT_SCRIPT = `(function () {
  try {
    var key = 'quickefi-lang';
    if (localStorage.getItem(key)) return;
    var path = location.pathname;
    if (path.slice(-5) === '.html') return;
    var prefixes = ['en', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'it', 'es', 'pt', 'ru', 'ar'];
    for (var i = 0; i < prefixes.length; i++) {
      var base = '/' + prefixes[i];
      if (path === base || path === base + '/' || path.indexOf(base + '/') === 0) return;
    }
    var langs = navigator.languages || [navigator.language || ''];
    var target = '';
    var matched = false;
    for (var j = 0; j < langs.length && !matched; j++) {
      var value = String(langs[j] || '').toLowerCase();
      if (value.indexOf('zh') === 0) {
        target = /hant|tw|hk|mo/.test(value) ? 'zh-TW' : '';
        matched = true;
      } else if (value.indexOf('en') === 0) { target = 'en'; matched = true; }
      else if (value.indexOf('ja') === 0) { target = 'ja'; matched = true; }
      else if (value.indexOf('ko') === 0) { target = 'ko'; matched = true; }
      else if (value.indexOf('fr') === 0) { target = 'fr'; matched = true; }
      else if (value.indexOf('de') === 0) { target = 'de'; matched = true; }
      else if (value.indexOf('it') === 0) { target = 'it'; matched = true; }
      else if (value.indexOf('es') === 0) { target = 'es'; matched = true; }
      else if (value.indexOf('pt') === 0) { target = 'pt'; matched = true; }
      else if (value.indexOf('ru') === 0) { target = 'ru'; matched = true; }
      else if (value.indexOf('ar') === 0) { target = 'ar'; matched = true; }
    }
    if (!matched) target = 'en';
    if (!target) return;
    location.replace('/' + target + (path === '/' ? '/' : path));
  } catch (error) {}
})();`

const CJK_TOKENIZER = (text: string) => text.match(/[\u4e00-\u9fff]|[a-zA-Z0-9_.-]+/g) ?? []

function themeConfigFor(locale) {
  const p = locale.prefix
  const isCjk = locale.lang.startsWith('zh')

  return {
    logo: '/logo.svg',
    nav: [
      { text: locale.nav.guide, link: withPrefix(p, '/guide/'), activeMatch: withPrefix(p, '/guide/') },
      { text: locale.nav.downloads, link: withPrefix(p, '/downloads'), activeMatch: withPrefix(p, '/downloads') },
      { text: locale.nav.reference, link: withPrefix(p, '/reference/index-format'), activeMatch: withPrefix(p, '/reference/') },
      { text: locale.nav.showcase, link: withPrefix(p, '/showcase') },
      { text: locale.nav.changelog, link: withPrefix(p, '/changelog') },
      { text: locale.nav.resources, link: 'https://efires.opkg.cn/downloads' },
      { text: locale.nav.about, link: withPrefix(p, '/about') },
    ],
    sidebar: SIDEBAR_GROUPS.map((group) => ({
      text: locale.groups[group.key],
      collapsed: group.key === 'reference' || group.key === 'project',
      items: group.items.map((itemKey: string, index: number) => ({
        text: locale.items[itemKey],
        link: withPrefix(p, group.links[index]),
      })),
    })),
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: locale.ui.searchButton,
            buttonAriaLabel: locale.ui.searchButton,
          },
          modal: {
            noResultsText: locale.ui.noResults,
            resetButtonTitle: locale.ui.resetSearch,
            footer: {
              selectText: locale.ui.select,
              navigateText: locale.ui.navigate,
              closeText: locale.ui.close,
            },
          },
        },
        ...(isCjk ? { miniSearch: { options: { tokenize: CJK_TOKENIZER } } } : {}),
      },
    },
    outline: {
      level: [2, 3],
      label: locale.ui.outline,
    },
    docFooter: {
      prev: locale.ui.prev,
      next: locale.ui.next,
    },
    lastUpdated: {
      text: locale.ui.lastUpdated,
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short',
      },
    },
    editLink: {
      pattern: 'https://github.com/QuickEFI/QuickEFI-DOC/edit/main/docs/:path',
      text: locale.ui.editLink,
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/QuickEFI/QuickEFI' }],
    footer: {
      message: locale.ui.footerMessage,
      copyright: 'Copyright © 2024 JeoJay · 2026 QuickEFI',
    },
    darkModeSwitchLabel: locale.ui.darkMode,
    lightModeSwitchTitle: locale.ui.lightMode,
    darkModeSwitchTitle: locale.ui.darkModeTitle,
    sidebarMenuLabel: locale.ui.sidebarMenu,
    returnToTopLabel: locale.ui.backToTop,
    langMenuLabel: locale.ui.changeLanguage,
    skipToContentLabel: locale.ui.skipToContent,
    notFound: {
      title: locale.ui.notFoundTitle,
      quote: locale.ui.notFoundQuote,
      linkLabel: locale.ui.notFoundLink,
      linkText: locale.ui.notFoundLink,
    },
    i18nRouting: true,
  }
}

const locales: Record<string, unknown> = {}
for (const locale of SITE_LOCALES) {
  locales[locale.key] = {
    label: locale.label,
    lang: locale.lang,
    dir: locale.dir,
    description: locale.description,
    ...(locale.key === 'root' ? {} : { link: `/${locale.prefix}/` }),
    themeConfig: themeConfigFor(locale),
  }
}

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'QuickEFI',
  description: 'QuickEFI 官方文档：OpenCore EFI 配置、引导生成与维护工具的使用指南。',
  cleanUrls: true,
  lastUpdated: true,
  // VitePress 的类型只声明了 'dark'，但运行期支持 'auto'（跟随系统）。
  // @ts-expect-error 使用 auto 让首次访问跟随系统配色，同时保留右上角切换开关。
  appearance: { initialValue: 'auto' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${base}logo.png` }],
    ['meta', { name: 'theme-color', content: '#2d7dff' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'QuickEFI 文档' }],
    ['meta', {
      property: 'og:description',
      content: '快速、简单创建黑苹果引导文件，支持设备定制。',
    }],
    ['meta', { property: 'og:image', content: `${base}logo.png` }],
    ['script', {}, LANGUAGE_DETECT_SCRIPT],
  ],
  sitemap: {
    hostname: 'https://efibox.opkg.cn',
  },
  locales,
})
