# 注意事項

QuickEFI 會直接操作分割區、磁碟與 EFI。使用前請了解以下限制與風險。

## 權限

以下操作需要管理員權限：

- 列舉/掛載 ESP 分割區；
- 寫入 ESP 或磁碟；
- 讀取本機 ACPI 表。

未提高權限時相關按鈕會提示，不會無聲失敗。為其他電腦做 EFI 時，匯出硬體報告與 ACPI 表同樣需要相應權限。

## 寫入風險

- **寫入隨身碟會清空整顆磁碟**，包括所有分割區；
- **寫入 ESP 只覆寫 `EFI/BOOT` 與 `EFI/OC`**，保留 Microsoft 等其他廠商目錄；
- 寫入前請確認目標裝置，保留可開機的 EFI 備份與恢復媒體；
- 首次產生建議輸出到目錄，用備用 USB 隨身碟驗證後再寫入。

## 平台差異

| 功能 | Windows | macOS | Linux |
| --- | --- | --- | --- |
| 硬體掃描 | 完整 | 部分 | 部分 |
| 本機 USB 連接埠掃描 | 支援 | 手動新增 | 手動新增 |
| ESP 掛載/寫入 | 支援 | 支援 | 支援（未全面驗證） |
| 映像寫入 | 支援 | 支援 | 不提供 |
| UEFI 開機項目管理 | `bcdedit` | 無法使用 | 無法使用 |

桌面端在 Windows 上驗證最完整；macOS/Linux 的建置、圖示與分割區操作尚未全面實機驗證。

## 外部工具

- **DMG**：Windows 需要 `dmg2img.exe`，放在程式目錄或 PATH；macOS 使用系統內建 `hdiutil`。
- **RDR**：需要本機安裝 R-Drive Image，命令列入口為 `r-driveimagecl.exe`；來源分割區參數預設 `1:1`。
- **OCLP**：修補需要在 macOS 中執行 OCLP 完成，QuickEFI 只準備相關設定與資源。
- **網路**：主題、映像與 OCLP 索引透過 HTTPS 取得；自建來源需要確保可存取與 JSON 格式正確。

## 不保證成功

黑蘋果受硬體版本、BIOS、韌體、macOS 版本與驅動組合影響很大。QuickEFI 產生的是可檢查、可回溯的設定起點：

- 相容性提示不等於開機保證；
- 自動設定仍需要逐項檢查；
- 遇到問題時優先用歷史記錄與 EFI 備份回退；
- 保留一個可開機的隨身碟，避免在無法開機時失去恢復手段。

## 授權與上游

QuickEFI fork 自 [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool)，原專案著作權歸 © 2024 JeoJay 所有。本專案依 [AGPL-3.0](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) 發布，必須保留原始著作權與授權聲明。
