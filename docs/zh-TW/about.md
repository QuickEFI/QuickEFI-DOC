# 關於 QuickEFI

QuickEFI 是一個免費、離線的 OpenCore 引導設定工具，目標是讓一般使用者也能完成從硬體辨識到 EFI 產生的完整流程。

它 fork 自 [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool)，沿用其設定規則與 OpenCore/Dortania 推薦流程，並把功能重組為三個分類：

- **硬體資訊**：CPU、主機板、顯示卡、音效卡、網路卡、WiFi、藍牙、磁碟、USB 控制器與螢幕；
- **產生引導**：設定精靈、自訂 SSDT、自訂 USB、自訂 EDID、產生引導、主題管理、歷史記錄；
- **實用工具**：映像檔管理、OCLP 修補、資源更新、分割區掛載、引導管理、常見問題。

## 專案連結

- [QuickEFI 主儲存庫](https://github.com/QuickEFI/QuickEFI)
- [最新發布](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [問題回報](https://github.com/QuickEFI/QuickEFI/issues)
- [文件儲存庫](https://github.com/QuickEFI/QuickEFI-DOC)

## 上游與授權

QuickEFI 的設定規則與歷史版本來自 [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool)，原專案著作權歸 © 2024 JeoJay 所有。

本專案依 [GNU Affero 通用公共授權條款第 3 版（AGPL-3.0）](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) 發布：

- 你可以自由使用、修改和再散布；
- 必須保留原始著作權與授權聲明；
- 修改後的版本需要以相同授權條款提供原始碼。

如果只想使用上游版本，請前往 [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool)。

## 相關專案

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg)：引導與設定規範
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/)：安裝與疑難排解指南
- [USBToolBox](https://github.com/USBToolBox/tool)：USB 連接埠對應與 UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen)：內顯介面與 EDID 注入
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)：舊機型修補

## 文件網站

本站使用 [VitePress](https://vitepress.dev/) 建置，原始碼位於 [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC)，推送到 `main` 後由 GitHub Actions 自動部署。

如果發現文件錯誤或希望補充案例，歡迎在文件儲存庫提交 Issue 或 Pull Request。

::: warning 免責聲明
黑蘋果安裝存在風險，可能導致資料遺失或系統無法開機。請自行備份資料並承擔相應風險。QuickEFI 不保證任何硬體組合都能成功啟動 macOS。
:::
