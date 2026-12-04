# 自訂 EDID

EDID 注入用於修復 Intel 內顯在 HDMI/DP 介面上的黑屏、解析度異常或更新率受限。QuickEFI 把螢幕 EDID 寫入內顯的 `DeviceProperties`，隨 EFI 一起生效。

::: info 適用範圍
EDID 自訂針對 Intel 內顯的三個介面：`AAPL00`、`AAPL01`、`AAPL02`，對應 WhateverGreen 的 `override-no-connect`。無內顯平台會停用此功能。
:::

## 取得 EDID

有三種方式：

1. **讀取本機螢幕**：工具列出目前連接的螢幕與 EDID；
2. **匯入檔案**：選擇 `.bin` 格式的 EDID；
3. **貼上十六進位**：從其他工具複製 128/256 位元組的 EDID 內容。

## 分配介面

每個內顯介面可以選擇一台螢幕，也可以依連接類型自動分配：

- **HDMI**：常見於電視與部分螢幕；
- **DP**：DisplayPort 介面；
- **VGA**：舊螢幕或轉接情境。

自動分配會依目前介面的連接類型匹配螢幕。若介面編號與實體連接埠不一致，可以手動調整。

## 寫入位置

產生 EFI 時，EDID 會寫入 `config.plist` 的 `DeviceProperties`：

```text
PciRoot(0x0)/Pci(0x2,0x0)
└── AAPL00,override-no-connect = <EDID 資料>
```

介面與產生 EFI 時選取的內顯介面保持一致。重新產生 EFI 會覆寫之前的注入值。

## 注意事項

- 介面編號與 framebuffer 連接埠的對應關係因平台而異，不能只看主機板絲印。
- 注入錯誤螢幕的 EDID 可能導致黑屏或解析度異常；建議一次只改一個介面。
- 如果使用獨顯輸出，通常不需要內顯 EDID 注入。
- 修改後先用備用 USB 隨身碟驗證，確認顯示正常再寫入 ESP。

## 常見問題

::: details 注入後仍然黑屏
確認螢幕連接的是內顯對應的介面，並檢查 framebuffer 設定是否已啟用該連接埠。部分平台需要同時設定 `framebuffer-conX-enable` 與介面類型。
:::

::: details 如何恢復
刪除 `DeviceProperties` 中對應的 `AAPL0x,override-no-connect` 項目，或從歷史記錄重新產生一份未注入 EDID 的設定。
:::

## 下一步

- [產生引導](./generate.md)：把 EDID 注入匯入最終 EFI。
- [常見問題](./faq.md)：顯示與介面相關的疑難排解。
