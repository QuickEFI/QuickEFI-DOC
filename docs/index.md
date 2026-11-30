---
layout: home

hero:
  name: QuickEFI
  text: OpenCore EFI 配置与引导生成
  tagline: 从硬件识别到 EFI 写入，把复杂的 OpenCore 配置整理成可检查、可回退的步骤。
  image:
    src: /logo.svg
    alt: QuickEFI
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quick-start
    - theme: alt
      text: 了解功能
      link: /guide/
    - theme: alt
      text: 成功案例
      link: /showcase

features:
  - icon:
      src: /icons/cpu.svg
    title: 硬件识别
    details: 读取 CPU、主板、显卡、声卡、网卡、蓝牙、磁盘与显示器，给出 macOS 兼容性提示，也支持导入其它机器的硬件报告。
    link: /guide/hardware
    linkText: 查看硬件信息
  - icon:
      src: /icons/sliders.svg
    title: 设置向导
    details: 按平台、平台代号与 macOS 版本推荐机型和驱动；简化模式够用，高级模式可以编辑完整字段。
    link: /guide/wizard
    linkText: 打开设置向导
  - icon:
      src: /icons/file-code.svg
    title: SSDT 定制
    details: 基础补丁随平台自动重算，支持提取本机 ACPI 表、导入预置表与本地 AML，并统一汇入最终 EFI。
    link: /guide/ssdt
    linkText: 了解 SSDT
  - icon:
      src: /icons/usb.svg
    title: USB 与 EDID
    details: 在页面内勾选 USB 端口并生成 UTBMap.kext；按接口注入显示器 EDID，修复 HDMI/DP 黑屏。
    link: /guide/usb
    linkText: 定制 USB
  - icon:
      src: /icons/display.svg
    title: 主题管理
    details: 从主题市场安装经过 sha256 校验的主题，也可以 GoldenGate 为模板制作自己的 OpenCore 引导界面。
    link: /guide/theme
    linkText: 管理主题
  - icon:
      src: /icons/package.svg
    title: 实用工具
    details: 镜像下载与烧录、OCLP 补丁源、OpenCore/Kext 资源更新、ESP 挂载、EFI 备份与 UEFI 启动项管理。
    link: /guide/images
    linkText: 浏览工具
---

## 从硬件到 EFI，一条清晰的路径

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. 准备</strong>
    <span>确认 BIOS 设置与目标 macOS 版本，下载对应平台的安装包。</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. 配置</strong>
    <span>识别硬件，按向导选择平台、机型、驱动、SSDT、USB 与 EDID。</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. 生成</strong>
    <span>先输出到目录验证，确认无误后再备份并写入 ESP 分区。</span>
  </a>
</div>

## 为什么选择 QuickEFI

- **离线优先**：硬件识别、配置生成、SSDT/EDID 处理全部在本机完成，不上传硬件信息。
- **过程可检查**：每个步骤都能看到将要写入的配置、驱动与补丁，生成前有完整汇总。
- **结果可回退**：写入 ESP 前可备份到 `EFI-backup-时间戳`，历史记录保留每次生成的配置快照。
- **跟随上游**：沿用 RapidEFI 的配置规则与 OpenCore/Dortania 推荐流程，并持续更新 OpenCore 与 Kext 资源。
- **开源免费**：基于 AGPL-3.0 发布，没有广告，也没有功能内购。

::: warning 请先备份
QuickEFI 不能保证所有硬件一次成功启动 macOS。生成结果只是可检查的起点，请保留可恢复的 EFI 与安装介质，并在写入磁盘前备份重要数据。
:::
