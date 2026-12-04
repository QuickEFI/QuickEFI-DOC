---
title: 下載 QuickEFI
description: 下載 QuickEFI 用戶端（Windows、macOS、Linux），查看系統需求與安裝步驟。
---

# 下載 QuickEFI

QuickEFI 是免費、離線的 OpenCore 引導設定工具。桌面端安裝包由 GitHub Actions 從原始碼建置，不包含任何 macOS 安裝映像。

## 穩定版

正式版本發布在 GitHub Releases，選擇對應平台的壓縮檔：

| 平台 | 架構 | 檔案 | 下載 |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [下載](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal（Intel / Apple Silicon） | `QuickEFI-macOS-universal.zip` | [下載](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [下載](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> 直連指向最新正式版；若回傳 404，請到 [Releases](https://github.com/QuickEFI/QuickEFI/releases) 手動選擇對應版本。

## 測試版（Beta）

每次推送到主分支都會重建 `beta` Release，包含最新功能，可能不穩定。遇到問題時請先切回穩定版確認。

[下載 Beta 建置](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## 系統需求

- **Windows**：Windows 10 1809 以上或 Windows 11，x64。
- **macOS**：macOS 10.15 Catalina 以上，Intel 與 Apple Silicon 皆可。
- **Linux**：x64 桌面環境，需要 GTK 3 執行階段（多數發行版已預裝）。
- 產生 EFI、下載映像與寫入 USB 隨身碟時需要額外的磁碟空間。

::: info 平台差異
Windows 上的功能驗證最完整；macOS 與 Linux 可以完成設定與產生，但分割區操作和 USB 連接埠掃描尚未做完整實機驗證。需要處理 ESP、寫盤或本機 USB 掃描時，建議使用 Windows。
:::

## 安裝

### Windows

1. 解壓縮 `QuickEFI-Windows-x64.zip`。
2. 執行 `quickefi.exe`。首次啟動若出現 SmartScreen 提示，選擇「更多資訊 → 仍要執行」。

### macOS

1. 解壓縮 `QuickEFI-macOS-universal.zip`，把 `QuickEFI.app` 拖進「應用程式」。
2. 首次開啟若被 Gatekeeper 攔截，按右鍵選擇「打開」，或在「系統設定 → 隱私權與安全性」中允許。

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## 下載後確認

- 檔名應與上表一致，壓縮檔內不應出現多餘的執行檔。
- Release 頁面會列出該版本的提交與建置編號，可與應用程式「關於」頁顯示的版本對照。
- 從第三方鏡像取得的檔案，請以 GitHub Releases 的產物為準。

## 還需要 macOS 安裝映像？

QuickEFI 只產生 EFI，不提供 macOS 安裝包。映像直連、寫盤指南與 DMG/ISO/CDR 轉換見[映像資源](https://efires.opkg.cn/downloads)。

想自行編譯或審查程式碼，見[原始碼建置](/zh-TW/reference/build)。
