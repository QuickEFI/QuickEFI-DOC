# OCLP 修補

OpenCore Legacy Patcher（OCLP）用於讓舊機型或不受支援的新硬體在較新的 macOS 上恢復功能。QuickEFI 負責準備 OCLP 相關資源與設定，修補本身需要在 macOS 中執行 OCLP 完成。

## 頁面能做什麼

- 列出 OCLP 各分支與對應的 KDK 版本；
- 設定自訂 OCLP 索引；
- 設定 GitHub 加速前綴；
- 查看版本說明與下載入口。

## 什麼時候需要 OCLP

- 舊 Intel 內顯在新系統上失去硬體加速；
- 部分 Broadcom/Intel 無線網路卡需要根修補恢復功能；
- 舊機型需要跳過機型檢查或恢復顯示卡驅動；
- 使用 OCLP 的 KDK 方案處理 Metal 相關能力。

設定精靈中選擇需要 OCLP 的 WiFi 方案時，會連動相關驅動、SIP、AMFI、開機參數與核心封鎖項目。這些設定只是為修補做準備，不會代替 OCLP 本身。

## 推薦流程

1. 在 QuickEFI 中完成平台與 WiFi/顯示卡相關設定，產生 EFI；
2. 安裝 macOS，確認系統可以開機；
3. 在 macOS 中下載並執行對應版本的 OCLP；
4. 依 OCLP 指引安裝根修補（Root Patch）；
5. 重新開機後驗證顯示卡加速、WiFi、藍牙等功能。

::: warning 先能開機，再套用修補
不要在沒有可開機 EFI 的情況下先套用 OCLP 修補。修補會修改系統卷宗，出問題時需要能回滾或重裝。
:::

## 自訂索引

偏好設定 →「資源來源」中可以設定 OCLP 索引 URL，格式為 JSON（`schema = 1`）：

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建鏡像"
    }
  ]
}
```

也接受 `oclp` / `items` 陣列，以及 `url` / `downloadUrl` 欄位。項目會與 GitHub 發布清單一起顯示。

## 相關連結

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [OCLP 文件](https://dortania.github.io/OpenCore-Legacy-Patcher/)
