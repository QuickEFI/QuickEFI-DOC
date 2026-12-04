# 常見問題

應用程式內建 **9 類 44 條**問答，支援搜尋與全部展開，涵蓋安裝、BIOS、顯示卡/EDID、網路卡、USB、SSDT、OCLP、映像與本軟體流程。本頁列出最常見的幾類問題，完整內容請在應用程式內「常見問題」查看。

## 安裝前

::: details 需要什麼樣的 BIOS 設定？
Secure Boot 關閉、CSM 關閉、UEFI only、SATA=AHCI、Above 4G Decoding 開啟、Fast Boot 關閉。舊平台或部分 AMD 顯示卡可能需要開啟 CSM，具體以硬體資訊頁提示為準。
:::

::: details 我的硬體能裝嗎？
先在[硬體資訊](./hardware.md)頁查看相容性提示。綠色通常可用，黃色需要額外驅動或修補，紅色表示不相容。提示只是輔助判斷，不能保證一定開機。
:::

::: details 應該選哪個 macOS 版本？
優先選擇你的硬體有成熟方案的版本。新系統對舊顯示卡與網路卡的支援可能變差；舊平台也不必盲目追新。設定精靈會依平台與機型篩選可用版本。
:::

## 開機與 OpenCore

::: details 開機沒有 OpenCore 選單
確認 BIOS 開機順序中 OpenCore 所在磁碟排在首位，Secure Boot 已關閉，ESP 中存在 `EFI/BOOT/BOOTx64.efi`。也可以先在 BIOS 開機選單中手動選擇該磁碟。
:::

::: details 卡在 EB 或禁止符號
先檢查開機參數與 Booter Quirks。設定精靈提供了常見卡 EB 修復方案；同時確認 Kext 版本與目標 macOS 匹配。建議一次只改一個變數。
:::

::: details 修改設定後無法開機
使用[歷史記錄](./history.md)載入上一份可用設定，或用備用 USB 隨身碟開機後恢復 `EFI-backup-*`。不要在無法開機的機器上繼續反覆覆寫 ESP。
:::

## 顯示卡與顯示

::: details HDMI/DP 黑屏
常見於 Intel 內顯介面未正確對應。可以在[自訂 EDID](./edid.md)中注入螢幕 EDID，並檢查 framebuffer 介面設定。獨顯輸出通常不需要內顯 EDID 注入。
:::

::: details 內顯沒有硬體加速
確認平台代號、內顯型號與 framebuffer 方案匹配；部分新系統需要 OCLP 根修補才能恢復舊內顯加速。無內顯平台會停用相關選項。
:::

## 網路

::: details WiFi 無法使用
Intel、Broadcom、Atheros 與 Qualcomm 方案的支援方式不同。需要修補時，設定精靈會連動 OCLP、SIP、AMFI 與開機參數；修補本身需在 macOS 中執行 OCLP 完成。詳見[OCLP 修補](./oclp.md)。
:::

::: details 藍牙無法使用
藍牙通常接在內部 USB 連接埠上。確認[自訂 USB](./usb.md)中對應連接埠已設為「內建」並保留勾選，同時檢查藍牙 Kext 與 USB 連接埠對應是否匹配。
:::

## USB 與周邊

::: details USB 連接埠部分失效
重新掃描並勾選實際使用的連接埠，注意 USB3 介面會同時佔用 USB2 與 USB3 連接埠。macOS 單一控制器通常最多辨識 15 個連接埠，連接埠過多時需要精簡。
:::

::: details 睡眠立即喚醒
把藍牙、攝影機等內部連接埠設為「內建」，並移除未使用連接埠的對應。也可以檢查 `USBWakeFixup` 等與睡眠相關的設定。
:::

## 映像與磁碟

::: details 寫入隨身碟失敗
確認隨身碟沒有被其他程式佔用，目標碟容量足夠，並以管理員身分執行。Windows 寫入 DMG 需要 `dmg2img.exe`；RDR 需要安裝 R-Drive Image。詳見[映像檔管理](./images.md)。
:::

::: details 寫入 ESP 後 Windows 不見了
QuickEFI 只覆寫 `EFI/BOOT` 與 `EFI/OC`，不會刪除 `EFI/Microsoft`。如果 Windows 開機項目消失，可以在 BIOS 開機選單中手動選擇 Windows，或用 Windows 開機修復重建開機項目。詳見[引導管理](./boot.md)。
:::

## 其他

::: details 產生 EFI 需要管理員權限嗎？
輸出到目錄不需要；寫入 ESP、列舉/掛載分割區、讀取本機 ACPI 表需要管理員權限。未提高權限時相關按鈕會提示。
:::

::: details 為什麼不能保證一次成功？
黑蘋果受具體硬體版本、BIOS、韌體與系統版本影響很大。QuickEFI 提供的是可檢查、可回溯的設定起點，仍需要在實機上驗證與調整。
:::
