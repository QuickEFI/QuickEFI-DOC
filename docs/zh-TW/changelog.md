---
title: 更新日誌
description: QuickEFI 與上游 RapidEFI 的歷史版本更新記錄。
---

# 更新日誌

> 本頁保留上游 RapidEFI 的歷史記錄內容；QuickEFI 自 fork 起的變更以 [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases) 為準。


## RapidEFI-Pro-v5.0.0 (基於 OpenCore-v1.0.7) -- 2026-6-29

### 新增功能

1. 新增第 3 代及以下舊平台支援以及自動設定 EFI 能力

2. 新增異機硬體資料匯入功能，支援拖放或選擇硬體報告及 ACPI 表目錄，可在另一台電腦上匯入目標機器資料並自動產生 EFI。

3. 新增設定項目分類展示，開機參數、可選 Kexts、可選設定均依用途分類，並補充對應的參數及功能說明，方便快速查找和選擇。

4. 新增自動設定 EFI 個人化設定，支援在輸出前調整目標 macOS 版本、SMBIOS、音效卡配置 ID、Above 4G Decoding、CPU 類型、平台類型及 SSDT 方案。CPU 類型、平台類型和平台資訊預設依硬體辨識結果自動匹配，如遇辨識偏差或特殊硬體，也可手動調整，兼顧自動化效率與個人化設定需求。

5. 新增完整的 SSDT 自動自訂功能，內建 SSDT 工具鏈，可依 ACPI 表選擇平台修補、產生自訂 SSDT，並自動合併寫入 EFI。

6. 新增不相容 PCI 裝置自動處理功能，可產生裝置封鎖 SSDT，並為需要仿冒的顯示卡產生對應的 SSDT 仿冒修補。

7. 新增 Intel 內顯介面自訂，可依 Framebuffer 設定 con 介面、索引號、Bus ID 與介面類型，並提供常用參考方案。

8. 新增 SMBIOS 設定與詳細說明，可查看各機型支援的 macOS 範圍、適用顯示卡方案及特殊注意事項。

9. 新增 Booter Quirks 可選設定，提供多套卡 EB 修復方案，也可手動調整各項 Booter Quirks。

10. 新增 Microsoft Surface 系列驅動與 SSDT、HP ACPI Patch，以及 HEDT 伺服器平台 SSDT-APIC 推薦修補。

11. 新增混合架構 CPU 的 `ctrsmt=full` 大小核排程參數。

12. 新增獨立的「自訂 SSDT」工具與指南入口，提供平台修補、音效卡修補、顯示卡仿冒、裝置封鎖及亮度修補等分類說明與操作參考。

### 功能最佳化

1. 最佳化 macOS 版本與 SMBIOS 機型連動，依目標 macOS 自動篩選並推薦相容機型；切換 SMBIOS 時也會自動調整到受支援的系統版本。

2. 最佳化硬體資訊自動設定範圍，補充 CPU、品牌、主機板、內顯、內建網路卡、儲存控制器及藍牙裝置的自動設定。

3. 最佳化硬體相容性分析與展示，完善顯示卡、多顯示卡、網路卡、WiFi、藍牙、磁碟、NVMe 及儲存控制器的相容性提示。

4. 最佳化 AMD 平台辨識與設定規則，補充主機板晶片組、NVMe、內顯及 AMD Legacy 平台的相容性處理。

5. 最佳化 SSDT 自訂流程，支援 Windows、macOS、Linux 平台讀取 ACPI 表，並增加平台修補推薦、批次處理和自訂指南。

6. 最佳化無線網路卡與 OCLP 連動，Intel、Broadcom、Atheros WiFi 需要修補時，自動處理相關驅動、SIP、AMFI、開機參數及核心封鎖項目；選擇 Qualcomm WiFi 時自動匹配對應藍牙驅動。

7. 最佳化 Kext 驅動相依性連動，選擇驅動組合時自動加入需要同時啟用的子驅動和配套相依性，減少漏選與重複選擇。

8. 最佳化 Intel 內顯進階設定，介面自訂與 EDID 注入、HDMI 黑屏及介面修復選項保持連動。

9. 最佳化音效卡與 ACPI 設定，支援選擇音效卡配置 ID，並增加 HPET IRQ Patch 設定入口。

10. 最佳化自動設定 EFI 輸出流程，增加產生進度與日誌展示，輸出完成後可直接開啟 EFI 目錄。

11. 最佳化歷史記錄與加工 EFI 流程，減少不同設定之間的資料相互影響，便於繼續編輯和重新匯出。

12. 最佳化 Intel 第 12 代及以上平台 CPU 變頻驅動連動，選擇 MacPro7,1 機型時自動推薦 CPUFriend 與 CPUFriendDataProvider 配套驅動。


## RapidEFI-v4.1.0 (基於 OpenCore-v1.0.6) -- 2025-10-19

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（AMD Ryzen 內顯使用者需要自行加入，非常重要！！！）
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.升級至 OC1.0.6 最新開發版（工具基礎 kexts 已同步更新）

- 3.新增獨顯設定區塊，方便快速找到部分顯示卡所需開機參數與可選 Kexts

- 4.新增藍牙設定區塊，加入常用藍牙類型（包括 Qualcomm 藍牙），可以個別設定藍牙驅動

- 5.新增【雜項修復】->【UEFI 設定】，修復部分平台 OpenCore 引導 UI 不顯示問題

- 6.新增【雜項修復】->【Kernel 設定】->停用電源管理選項，修復部分平台因電源管理導致的開機崩潰問題

- 7.新增【WiFi 驅動】-> USB WiFi 所需 WiFi 驅動

- 8.調整【Intel WiFi】驅動分類，增加 itlwm.kext 可選（主要針對 macOS Tahoe 26）

- 9.調整【Broadcom WiFi】驅動分類，支援 BCM4331、BCM43224 等舊 Broadcom 無線網路卡

- 10.調整【Qualcomm WiFi】驅動，依所選 macOS 版本自動加入對應驅動，支援 macOS Mojave 10.14 ~ macOS Sequoia 15

- 11.增加 apfs_aligned.efi 驅動（選擇 Tahoe 26 版本後自動加入），主要修復部分平台安裝 macOS Tahoe 26 後，自動啟用 FileVault 導致登入密碼錯誤問題

- 12.開機參數區塊，增加部分常用參數，UI 調整，同時顯示參數和說明

- 13.可選 kexts 驅動，UI 調整，同時顯示參數和 Kext 說明
    
- 14.內顯設定區塊，螢幕 EDID 改進，自動注入目前 EDID

- 15.特殊主機板區塊，增加 B150、B250 OEM 主機板選項

- 16.增加《macOS Tahoe 26》簡易指南

- 17.其他已知問題改進與修復

## RapidEFI-v4.0.0 (基於 OpenCore-v1.0.5) -- 2025-7-19

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！

    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.相容 macOS Tahoe 26，更新 OpenCore 至最新 1.0.5 正式版，Kexts 同步更新
  
   - USBInjectAll-v1.0，相容 macOS Tahoe 26

   - USBToolBox to 1.2.0，相容 macOS Tahoe 26

- 3.更新至 AppleALC 1.9.5 layout-id 查詢資料庫

- 4.修復 Desktop 桌面端第 10 代內顯計算 ID 錯誤問題

- 5.硬體資訊偵測小工具（hdinfo-v0.5.exe）增強
     - 支援黑蘋果絕大多數音效卡型號偵測、部分 NVMe SSD 不相容偵測（不相容會以紅色標出），支援取得 PCI 裝置 ACPI 路徑及 PCI 路徑，支援取得螢幕 EDID。
     - 黑蘋果常見基礎 BIOS 設定偵測及建議（Secure Boot、CSM、Resizable BAR、Above 4G Decoding、AHCI），有單獨需要的可以自行下載
- 6.其他改進與修復


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (基於 OpenCore-v1.0.4) -- 2025-3-30

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2.新增螢幕 EDID 輸入互動 UI，可透過文字輸入框手動輸入或貼上 EDID 資料
- 3.新增「工具與指南」-「OCLP-X 修補」區塊，新增 OCLP 專用修改版指南（支援 Intel WiFi 修補）
    - 點選前往[OpenCore Legacy Patcher 修改版 by JeoJay](https://github.com/JeoJay127/OCLP-X/releases)，下載修改版 OpenCore-Patcher.pkg
    
- 4.硬體資訊偵測資料庫持續跟進與改善，增強對不同硬體的辨識能力，提升裝置相容性偵測的準確性、有線網路卡自動匹配 Kext 提示等
- 5.硬體資訊偵測小工具（hdinfo-v0.4.exe）增強
     - 支援黑蘋果絕大多數音效卡型號偵測、部分 NVMe SSD 不相容偵測（不相容會以紅色標出），支援取得 PCI 裝置 ACPI 路徑及 PCI 路徑，支援取得螢幕 EDID。
     -  黑蘋果常見基礎 BIOS 設定偵測及建議（Secure Boot、CSM、Resizable BAR、Above 4G Decoding、AHCI），有單獨需要的可以自行下載
- 6.其他改進與修復


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (基於 OpenCore-v1.0.4) -- 2025-3-9

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
- 2.更新至 OpenCore-v1.0.4 Release 版本。Kexts 同步更新，AppleALC layout 資料庫更新
- 3.硬體資訊偵測小工具（hdinfo-v0.3.exe）增強
     - 支援黑蘋果絕大多數音效卡型號偵測、部分 NVMe SSD 不相容偵測（不相容會以紅色標出），支援取得 PCI 裝置 ACPI 路徑及 PCI 路徑，支援取得螢幕 EDID。
     -  黑蘋果常見基礎 BIOS 設定偵測及建議（Secure Boot、CSM、Resizable BAR、Above 4G Decode、AHCI），有單獨需要的可以自行下載
- 4.其他改進與修復

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (基於 OpenCore-v1.0.3) -- 2025-3-2

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)

- 2.硬體資訊偵測小工具（hdinfo-v0.2.exe）增強，支援取得 PCI 裝置 ACPI 路徑及 PCI 路徑，支援取得螢幕 EDID。
     黑蘋果常見基礎 BIOS 設定偵測及建議（Secure Boot、CSM、Resizable BAR、Above 4G Decode、AHCI），有單獨需要的可以自行下載
- 3.支援黑蘋果絕大多數音效卡型號偵測、部分 NVMe SSD 不相容偵測（不相容會以紅色標出）
- 4.Rapid 工具整合 hdinfo-v0.2.exe 硬體資訊偵測工具
- 5.部分 kexts 更新及問題修復
- 6.其他改進與修復

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (基於 OpenCore-v1.0.3) -- 2025-1-27

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.增加音效卡 IRQ 衝突修復 ACPI 修補（不需要 SSDT-HPET 那一套及修補）

- 3.AMFIPass.kext 與開機參數 amfi=0x80 解除綁定，不再預設加入 AMFIPass.kext，可以查看【可選 Kext】詳細說明

- 4.修復開機參數 amfi=0x80 和 ipc_control_port_options=0 取消勾選後不生效問題

- 5.修復第 6 代桌上型 HD530 內顯仿冒 HD620 平台 id 填寫錯誤問題

- 6.硬體偵測資訊增強，支援取得 PCI 裝置 ACPI 路徑及 PCI 路徑，支援取得螢幕 EDID（目前單獨提取為一個硬體資訊偵測小工具，還未整合到 RapidEFI 工具）

- 7.其他改進與修復

## RapidEFI-v3.5.0 (基於 OpenCore-v1.0.3) -- 2024-12-15

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.修復【加工 EFI】重新匯出 EFI 後，仿冒 CPU ID 遺失問題

- 3.增加 Intel 第 15 代 Arrow Lake 平台 Ultra 支援
   
  - 強烈建議使用 SSDTTime 擷取自訂好（RTCAWAC、EC、USBX、PLUG、SBUS），替換工具產生 EFI->ACPI 目錄下所有預製 SSDT ！！！

- 4.其他改進與修復


## RapidEFI-v3.4.0 (基於 OpenCore-v1.0.3) -- 2024-12-8

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.更新 OpenCore 至最新 1.0.3 版本，Kexts 同步更新

- 3.更新至 AppleALC 1.9.3 layout-id 查詢資料庫

- 4.其他改進與修復

## RapidEFI-v3.3.0 (基於 OpenCore-v1.0.2) -- 2024-11-18

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！
  
    - 如果需要相關協助，具體可以參考[說明文件](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)
  
- 2.修復 Windows 版本退出程式時卡死或退出緩慢問題

- 3.修復個別 Kext 二進位檔案缺失問題

 - 4.其他改進與修復

## RapidEFI-v3.2.0 (基於 OpenCore-v1.0.2) -- 2024-11-5

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！

- 2.更新至 AppleALC 1.9.2 layout-id 查詢資料庫（AMD Ryzen 專用 AppleALC 1.9.3，修復音效卡問題）

- 3.加入 Sequoia 15 系統 Intel WiFi 支援（勾選後，只需進入系統使用 OCLP Intel 專用版 2.1.x 套用修補後重新開機即可）

- 4.依作者 NootRX 驅動更新情況，改進加入此驅動的邏輯，勾選該驅動時，不再預設加入 WhateverGreen.kext

- 5.選擇 MacPro7,1 機型時，使用 Navi 核心的免驅動 AMD 顯示卡，可以選擇移除 WhateverGreen.kext 驅動，減少黑屏問題

- 6.主題包大小精簡（含主題包的 EFI 精簡壓縮檔縮減至 6M 左右）

 - 7.其他改進修復


## RapidEFI-v3.1.0 (基於 OpenCore-v1.0.1) -- 2024-9-1

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！

- 2.更新至 AppleALC 1.9.1 layout-id 查詢資料庫

- 3.已知問題修復

   - 修復 Big Sur 11 系統，Broadcom 無線網路卡所需 BrcmBluetoothInjector.kext 驅動設定問題
   - 修復 Celeron 或 Pentium 處理器 hfs 設定問題
   - 其他改進修復

## RapidEFI-v3.0.0 (基於 OpenCore-v1.0.1，目前最新版本) -- 2024-8-13

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動（需要自行加入）！！！

- 2.加工 EFI - 再次編輯 EFI 功能
   
   - 以圖形化簡單勾選方式再次編輯 EFI

- 3.歷史記錄 - 產生 EFI 同時產生一筆歷史記錄

   - 可以依歷史記錄再次編輯、改名備註或匯出等

- 4.UI 全新改版
  
  - 支援深色模式

  - 支援應用程式內主題顏色切換

  - 支援應用程式內字型切換

- 5.已知問題修復

## RapidEFI-v2.3.0 (基於 OpenCore-v1.0.0) -- 2024-6-25

- 1.重要說明：由於著作權原因，目前已刪除 NootedRed.kext、NootRX.kext 驅動，與之相關的功能全部刪除

- 2.更新支援最新 macOS Sequoia 15

- 3.Kext 驅動更新

   - Lilu.kext 1.6.8 版本，支援 macOS Sequoia 15（無需加入 -lilubetaall 參數）

   - Intel WiFi 更新至 2.3 穩定版
   
   - AppleIGC 更新，支援 macOS Sequoia 15

- 4.AMD Vanilla 修補更新，已支援最新 macOS Sequoia 15

- 5.已知問題修復


## RapidEFI-v2.2.0 (基於 OpenCore-v1.0.0) -- 2024-5-17

- 1.更新 OpenCore 至 1.0.0 正式版

- 2.Intel WiFi 驅動調整，依 macOS 系統版本勾選加入驅動（不再預設加入多個 WiFi 驅動，減小體積）

- 3.品牌部分，增加 Chrome（特別是 ChromeBook 需要注意，強烈建議勾選）

- 4.更新了 AppleALC 最新 layout-id 表（2024-05-10 v1.9.0）


## RapidEFI-v2.1.0 (基於 OpenCore-v0.9.9) -- 2024-5-5

- 1.直接輸出 EFI 資料夾，不再預設壓縮 ZIP（設定輸出 EFI 提速 100% 以上，通常在 3 秒左右即可輸出，尤其對舊電腦提速非常明顯）

- 2.更新了 AppleALC 最新 layout-id 表

- 3.增加第 10 代 Ice Lake 內顯可能需要的 framebuffer 開機參數

- 4.增加內顯進階介面

    - 主要對第 6 ~ 10 代內顯提供更多必要或可選設定參數

    - 對第 8 ~ 10 代 400 系列以下主機板提供內顯 HDMI 介面防黑屏設定參數

    - 對第 10 代 500 系列主機板提供額外 EDID 注入設定參數（需要注入自己螢幕的 EDID 修復 HDMI 介面黑屏問題）

- 5.已知問題修復

     - 更正第 4 代 Pentium/Celeron 仿冒 CPU 問題

     - 增加第 10 代 Comet Lake 架構 U62 CPU 所需仿冒 ID

     - 修復[筆記型電腦相關驅動]同類型驅動重複問題



## RapidEFI-v2.0.0 (基於 OpenCore-v0.9.9)  -- 2024-3-16

- 1.更新至 OpenCore 0.9.9 版本

- 2.加入硬體資訊偵測，可供參考

- 3.Intel WiFi 驅動更新至最新 14.4，並且相容低版本系統。由於同時加入低版本系統驅動，所以加入 Intel 驅動後，EFI 大小會暴增！

- 4.Broadcom WiFi 驅動更新支援最新 14.4（注意只要是 14.x 系統，Broadcom WiFi 都需要使用 OCLP 套用修補才能正常使用）

## RapidEFI-v1.3.0 (基於 OpenCore-v0.9.8)  -- 2024-2-6

- 1.基於 OpenCore 0.9.8 版本
