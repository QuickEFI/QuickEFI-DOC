# 快速開始

本頁協助你在十分鐘內準備好 QuickEFI、確認 BIOS 設定，並產生第一份 EFI。

## 系統需求

| 平台 | 支援情況 | 說明 |
| --- | --- | --- |
| Windows 10/11 x64 | 主要目標，驗證最完整 | 支援硬體掃描、ESP 掛載、映像燒錄與 UEFI 開機項目管理 |
| macOS | 可用 | 部分 Windows 專屬操作會依平台隱藏或提示 |
| Linux | 可用 | 應用程式內不提供映像寫入；分割區操作未全面驗證 |

從原始碼建置需要 Flutter 3.41.x（CI 固定 3.41.9），詳見[原始碼建置](../reference/build.md)。

## 下載

- [最新發布](https://github.com/QuickEFI/QuickEFI/releases/latest)
- Windows：`QuickEFI-Windows-x64.zip`
- macOS：`QuickEFI-macOS-universal.zip`
- Linux：`QuickEFI-Linux-x64.tar.gz`

Windows 解壓縮後直接執行 `quickefi.exe`。如果提示缺少執行階段程式庫，可將發布包中的 `dll` 目錄（`msvcp140.dll`、`vcruntime140.dll`、`vcruntime140_1.dll`）與程式放在同一目錄，或安裝 Microsoft Visual C++ Redistributable。

## 首次啟動前

### 1. 檢查 BIOS

建議先確認以下設定，不同主機板的名稱可能略有差異：

- **Secure Boot**：關閉
- **CSM / 相容性支援模組**：關閉（部分舊平台或特定顯示卡需要開啟，見下文）
- **開機模式**：UEFI only
- **SATA 模式**：AHCI
- **Above 4G Decoding**：開啟
- **Fast Boot**：關閉

舊平台（第 4 代及以下）或部分 RX 400/500 系列顯示卡可能需要開啟 CSM，否則可能出現破圖或無法開機。硬體資訊頁會提供目前平台與顯示卡的提示，可搭配[設定精靈](./wizard.md)一起判斷。

### 2. 準備安裝媒體

在「映像檔管理」中下載 macOS 映像並寫入 USB 隨身碟，或使用既有的安裝媒體。映像寫入會清空整顆磁碟，請先確認目標裝置。詳見[映像檔管理](./images.md)。

### 3. 準備可恢復的 EFI

如果這台機器已有可用的 EFI，先備份到 USB 隨身碟或其他分割區。QuickEFI 寫入 ESP 時可以選擇「備份後覆寫」，但多一份外部備份更穩妥。

## 執行與權限

- 硬體辨識不需要管理員權限。
- 以下操作需要以管理員身分執行：列舉/掛載 ESP、寫入磁碟、讀取本機 ACPI 表。
- 未提高權限時相關按鈕會提示，不會無聲失敗。

## 產生第一份 EFI

1. 開啟**硬體資訊**，確認 CPU、主機板、顯示卡、網路卡等辨識結果。為本機做 EFI 時先點選「重新整理硬體資訊」。
2. 進入**設定精靈**，依序選擇 CPU 平台、平台類型、平台代號、macOS 版本與 SMBIOS 機型。
3. 視需要調整內顯/獨顯、音效卡、網路卡、WiFi/OCLP、開機參數與 UEFI 驅動。
4. 進入**自訂 SSDT**，確認基礎修補；需要時擷取或加入額外 SSDT。
5. 需要 USB 自訂時進入**自訂 USB**，掃描並勾選實際使用的連接埠。
6. 進入**產生引導**，檢查彙總，**先輸出到目錄**。
7. 用備用 USB 隨身碟開機測試；確認可以進入安裝程式或系統後，再考慮寫入 ESP。

::: warning 先驗證，再寫入
首次產生不要直接覆寫本機 ESP。輸出到目錄後，用備用 USB 隨身碟或另一顆磁碟驗證，確認無誤再寫入。
:::

## 下一步

- 了解每一步的作用：[完整工作流程](./workflow.md)
- 確認硬體與相容性：[硬體資訊](./hardware.md)
- 遇到問題：[常見問題](./faq.md)
- 從原始碼執行：[原始碼建置](../reference/build.md)
