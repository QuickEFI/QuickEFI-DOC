---
layout: home

hero:
  name: QuickEFI
  text: 高效黑蘋果安裝工具
  tagline: 快速、簡單建立黑蘋果引導檔案，支援裝置自訂
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: 硬體辨識
    details: 讀取 CPU、主機板、顯示卡、音效卡、網路卡、藍牙、磁碟與螢幕，提供 macOS 相容性提示，也支援匯入其他機器的硬體報告。
    link: /zh-TW/guide/hardware
    linkText: 查看硬體資訊
  - icon:
      src: /icons/sliders.svg
    title: 設定精靈
    details: 依平台、平台代號與 macOS 版本推薦機型與驅動；簡化模式已夠用，進階模式可以編輯完整欄位。
    link: /zh-TW/guide/wizard
    linkText: 開啟設定精靈
  - icon:
      src: /icons/file-code.svg
    title: SSDT 自訂
    details: 基礎修補隨平台自動重算，支援擷取本機 ACPI 表、匯入預設表與本機 AML，並統一匯入最終 EFI。
    link: /zh-TW/guide/ssdt
    linkText: 了解 SSDT
  - icon:
      src: /icons/usb.svg
    title: USB 與 EDID
    details: 在頁面內勾選 USB 連接埠並產生 UTBMap.kext；依介面注入螢幕 EDID，修復 HDMI/DP 黑屏。
    link: /zh-TW/guide/usb
    linkText: 自訂 USB
  - icon:
      src: /icons/display.svg
    title: 主題管理
    details: 從主題市集安裝經過 sha256 驗證的主題，也可以 GoldenGate 為範本製作自己的 OpenCore 引導介面。
    link: /zh-TW/guide/theme
    linkText: 管理主題
  - icon:
      src: /icons/package.svg
    title: 實用工具
    details: 映像下載與燒錄、OCLP 修補來源、OpenCore/Kext 資源更新、ESP 掛載、EFI 備份與 UEFI 開機項目管理。
    link: /zh-TW/guide/images
    linkText: 瀏覽工具
---

## 三步產生引導

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. 準備</strong>
    <span>確認 BIOS 設定與目標 macOS 版本，下載對應平台的安裝包。</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. 設定</strong>
    <span>辨識硬體，依精靈選擇平台、機型、驅動、SSDT、USB 與 EDID。</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. 產生</strong>
    <span>先輸出到目錄驗證，確認無誤後再備份並寫入 ESP 分割區。</span>
  </a>
</div>

## QuickEFI 的做法

- **離線優先**：硬體辨識、設定產生、SSDT/EDID 處理全部在本機完成，不上傳硬體資訊。
- **過程可檢查**：每個步驟都能看到將要寫入的設定、驅動與修補，產生前有完整彙總。
- **結果可回溯**：寫入 ESP 前可備份到 `EFI-backup-時間戳`，歷史記錄保留每次產生的設定快照。
- **跟隨上游**：沿用 RapidEFI 的設定規則與 OpenCore/Dortania 推薦流程，並持續更新 OpenCore 與 Kext 資源。
- **開放原始碼免費**：基於 AGPL-3.0 發布，沒有廣告，也沒有功能內購。

::: warning 請先備份
QuickEFI 不能保證所有硬體一次成功啟動 macOS。產生結果只是可檢查的起點，請保留可恢復的 EFI 與安裝媒體，並在寫入磁碟前備份重要資料。
:::
