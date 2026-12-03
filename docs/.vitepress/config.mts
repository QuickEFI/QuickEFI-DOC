import { defineConfig } from 'vitepress'

const base = '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: 'QuickEFI',
  description: 'QuickEFI 官方文档：OpenCore EFI 配置、引导生成与维护工具的使用指南。',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${base}logo.png` }],
    ['meta', { name: 'theme-color', content: '#2d7dff' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'QuickEFI 文档' }],
    ['meta', {
      property: 'og:description',
      content: '从硬件识别到 EFI 写入，把复杂的 OpenCore 配置整理成可检查、可回退的步骤。',
    }],
    ['meta', { property: 'og:image', content: `${base}logo.png` }],
  ],
  sitemap: {
    hostname: 'https://efibox.opkg.cn',
  },
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '指南', link: '/guide/', activeMatch: '/guide/' },
      { text: '参考', link: '/reference/index-format', activeMatch: '/reference/' },
      { text: '成功案例', link: '/showcase' },
      { text: '更新日志', link: '/changelog' },
      { text: '资源下载', link: 'https://efires.opkg.cn/downloads' },
      { text: '关于', link: '/about' },
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '指南总览', link: '/guide/' },
          { text: '快速开始', link: '/guide/quick-start' },
          { text: '完整工作流', link: '/guide/workflow' },
        ],
      },
      {
        text: '生成引导',
        items: [
          { text: '硬件信息', link: '/guide/hardware' },
          { text: '设置向导', link: '/guide/wizard' },
          { text: '定制 SSDT', link: '/guide/ssdt' },
          { text: '定制 USB', link: '/guide/usb' },
          { text: '定制 EDID', link: '/guide/edid' },
          { text: '生成引导', link: '/guide/generate' },
          { text: '历史记录', link: '/guide/history' },
          { text: '主题管理', link: '/guide/theme' },
        ],
      },
      {
        text: '实用工具',
        items: [
          { text: '镜像管理', link: '/guide/images' },
          { text: 'OCLP 补丁', link: '/guide/oclp' },
          { text: '资源更新', link: '/guide/resources' },
          { text: '分区挂载', link: '/guide/mount' },
          { text: '引导管理', link: '/guide/boot' },
          { text: '常见问题', link: '/guide/faq' },
        ],
      },
      {
        text: '参考',
        collapsed: true,
        items: [
          { text: '资源源与索引格式', link: '/reference/index-format' },
          { text: '源码构建', link: '/reference/build' },
          { text: '注意事项', link: '/reference/notes' },
        ],
      },
      {
        text: '项目',
        collapsed: true,
        items: [
          { text: '成功案例', link: '/showcase' },
          { text: '更新日志', link: '/changelog' },
          { text: '关于 QuickEFI', link: '/about' },
        ],
      },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
        miniSearch: {
          options: {
            tokenize: (text: string) =>
              text.match(/[\u4e00-\u9fff]|[a-zA-Z0-9_.-]+/g) ?? [],
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short',
      },
    },
    editLink: {
      pattern: 'https://github.com/QuickEFI/QuickEFI-DOC/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/QuickEFI/QuickEFI' },
    ],
    footer: {
      message: '基于 AGPL-3.0 发布 · 生成结果请在真机验证',
      copyright: 'Copyright © 2024 JeoJay · 2026 QuickEFI',
    },
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '回到顶部',
  },
})
