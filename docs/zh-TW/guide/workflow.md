# 完整工作流程

QuickEFI 把產生 EFI 拆成七個步驟。除 EDID 與主題外，其餘步驟都會直接影響最終結果。本頁說明每一步的輸入、輸出與先後相依性。

## 流程一覽

| 步驟 | 必要 | 主要輸出 |
| --- | --- | --- |
| [硬體資訊](./hardware.md) | 建議 | 平台辨識、相容性提示、硬體報告與 ACPI 表 |
| [設定精靈](./wizard.md) | 是 | 平台、機型、驅動、開機參數等設定模型 |
| [自訂 SSDT](./ssdt.md) | 是 | `guide_staging/ACPI` 下的 AML 檔案 |
| [自訂 USB](./usb.md) | 視需要 | `UTBMap.kext` 與 USBToolBox/UTBMap 設定 |
| [自訂 EDID](./edid.md) | 選用 | `DeviceProperties` 中的 `AAPL0x,override-no-connect` |
| [主題管理](./theme.md) | 選用 | `PickerVariant` 與 `EFI/OC/Resources` |
| [產生引導](./generate.md) | 是 | 目錄中的完整 EFI，或寫入 ESP 的 EFI |

## 1. 硬體資訊

開啟硬體資訊頁，先重新整理本機硬體。確認 CPU 平台、主機板晶片組、顯示卡、網路卡、WiFi、藍牙、磁碟與螢幕是否辨識正確。

- 相容性提示是輔助判斷：綠色通常表示可用，黃色表示需要額外修補或部分功能受限，紅色表示不相容或需要更換硬體。
- 為其他電腦做 EFI 時，匯入目標機器的硬體報告與 ACPI 表目錄。
- 確認無誤後，可以一鍵產生推薦設定並跳到設定精靈。

## 2. 設定精靈

設定精靈決定絕大多數設定：

- CPU 平台、平台類型（桌上型電腦/筆記型電腦/迷你主機/伺服器）、平台代號；
- 目標 macOS 版本與 SMBIOS 機型；
- 內顯、獨顯、音效卡配置、網路卡、WiFi/OCLP、藍牙；
- 開機參數、UEFI 驅動與 Booter Quirks。

簡化模式依平台推薦值組織選項；進階模式可以編輯完整欄位。平台或 macOS 版本變更後，基礎 SSDT 會自動重算。

## 3. 自訂 SSDT

三個 TAB 分別處理不同來源的 SSDT：

1. **基礎 SSDT**：平台自動附加的修補與依平台分組的選項。
2. **擷取 SSDT**：從本機匯出 ACPI 表，或選擇既有的 ACPI 目錄。
3. **可用 SSDT**：內建預設表與本機匯入的 `.aml` / `.dsl`。

加入的檔案統一放在應用程式資料目錄的 `guide_staging/ACPI`，產生 EFI 時作為唯一 ACPI 來源目錄。

## 4. 自訂 USB

在頁面內掃描控制器與連接埠，勾選實際使用的介面並設定類型（USB2 / USB3 / Type-C / 內建）。產生 `UTBMap.kext` 後會同時啟用 USBToolBox + UTBMap。

目前本機連接埠掃描只在 Windows 提供；macOS/Linux 可以手動新增連接埠。

## 5. 自訂 EDID（選用）

針對 Intel 內顯的三個介面（`AAPL00` / `AAPL01` / `AAPL02`）注入螢幕 EDID，用於修復 HDMI/DP 黑屏、解析度異常等問題。

- 讀取本機螢幕 EDID，或匯入 `.bin`、貼上十六進位；
- 為每個介面選擇螢幕，或依連接類型自動分配；
- 寫入 `DeviceProperties`，產生 EFI 時自動生效。

無內顯平台會停用注入。

## 6. 主題管理（選用）

選擇已下載主題或從主題市集安裝，套用後寫入 `PickerVariant`；匯出 EFI 時把主題 `Resources` 疊加到 `EFI/OC/Resources`。也可以 GoldenGate 為範本製作主題。

## 7. 產生引導

最後檢查彙總，選擇輸出目標：

- **目錄**：產生完整 EFI 資料夾，適合先驗證。
- **ESP 分割區**：掛載後直接寫入，只覆寫 `EFI/BOOT` 與 `EFI/OC`。

已有 EFI 時選擇「備份後覆寫」或「直接合併覆寫」。寫入完成後會驗證 `EFI/OC/config.plist`。

## 耦合規則

這些規則決定了為什麼建議依序走完流程：

- 平台、平台代號或 macOS 版本變更後，基礎 SSDT 自動重算，保留仍可用的勾選並補上該平台的新預設項目。
- SSDT 產生/擷取/匯入的檔案統一落在 `guide_staging/ACPI`，產生 EFI 時一起複製。
- USB 勾選後產生 `UTBMap.kext` 並寫入設定，自動啟用 USBToolBox + UTBMap。
- EDID 寫入 `DeviceProperties` 的 `AAPL0x,override-no-connect`，與設定 EFI 時選取的介面一致。
- 主題會把 `PickerVariant` 寫入 `config.plist`，並在匯出時疊加 `Resources`。
- 精靈裡的「產生 EFI」與產生引導頁共用同一個出口，避免兩套流程產生不同結果。

## 產生之後

1. 用備用 USB 隨身碟開機，確認能進入 OpenCore 選單與安裝程式。
2. 安裝完成後，把 EFI 複製到系統碟 ESP；Windows 與 macOS 雙系統時注意不要覆寫 Microsoft 目錄。
3. 保留一份可開機的 EFI 備份；升級 OpenCore 或 Kext 前先備份目前 EFI。
4. 需要調整時，可以在[歷史記錄](./generate.md#歷史記錄)中重新載入設定，而不是從零開始。
