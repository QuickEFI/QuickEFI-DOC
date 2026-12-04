# 資源來源與索引格式

主題與 OCLP 自訂來源透過偏好設定 →「資源來源」中的 URL 取得；映像索引有內建預設位址（`efires.opkg.cn`），也可以自訂。格式統一為 JSON，`schema` 目前為 `1`。每一個項目都可以在應用程式內直接「測試」連線與格式。

## 通用規則

- 索引必須是 UTF-8 編碼的 JSON 物件；
- 頂層 `schema` 為 `1`；
- 下載位址支援 `https://`；需要 GitHub 加速時可設定加速前綴；
- 帶 `sha256` 的項目會在下載後驗證，驗證失敗不會安裝；
- 陣列欄位允許多個下載位址時，依序回退。

## 主題索引

```json
{
  "schema": 1,
  "updated": "2026-11-30T00:00:00Z",
  "themes": [
    {
      "id": "vendor.dark",
      "name": "Dark",
      "author": "vendor",
      "version": "1.0.0",
      "description": "深色引導主題",
      "preview": "https://example.com/dark.png",
      "download": "https://example.com/dark.zip",
      "mirrors": ["https://mirror.example.com/dark.zip"],
      "sha256": "<sha256>",
      "size": 1234567,
      "variant": "Vendor\\Dark",
      "tags": ["dark"]
    }
  ]
}
```

| 欄位 | 必要 | 說明 |
| --- | --- | --- |
| `id` | 是 | 唯一識別碼 |
| `name` | 是 | 顯示名稱 |
| `author` | 否 | 作者 |
| `version` | 否 | 版本號 |
| `description` | 否 | 簡介 |
| `preview` | 否 | 預覽圖位址 |
| `download` | 是 | 主題 zip 下載位址 |
| `mirrors` | 否 | 備用下載位址 |
| `sha256` | 否 | 檔案驗證值 |
| `size` | 否 | 檔案大小（位元組） |
| `variant` | 是 | 寫入 `PickerVariant` 的值，通常為 `Vendor\Name` |
| `tags` | 否 | 分類標籤 |

主題 zip 解壓縮後需包含 `Resources/Image/<Vendor>/<Name>/*.icns`（也接受 `.png`），可選 `Resources/Font`、`Resources/Audio`、`Resources/Label`。

## 映像索引

映像檔管理使用 `releases` 結構，與資源站 `https://efires.opkg.cn/data/releases.json` 同源。未填寫自訂位址時，用戶端依序嘗試資源站、GitHub raw、本機快取，最後回退到內建索引。

```json
{
  "schema": 1,
  "updated": "2026-12-03T16:14:13.115Z",
  "releases": [
    {
      "id": "tahoe",
      "name": "macOS Tahoe",
      "major": "26",
      "accent": "#3a0ca3",
      "legacyRecovery": true,
      "online": {
        "boardId": "Mac-CFF7D910A743CAAF",
        "mlb": "00000000000000000",
        "osType": "latest"
      },
      "versions": [
        {
          "id": "26.7.3",
          "version": "26.7.3",
          "build": "25G342",
          "date": "2026-11-09",
          "latest": true,
          "offline": {
            "kind": "pkg",
            "url": "https://swcdn.apple.com/…/InstallAssistant.pkg",
            "size": 18388869343
          },
          "recovery": {
            "parts": [
              {
                "name": "macOS Tahoe 26.4 恢復版.part1.rar",
                "url": "https://shared.pika.net.cn/…/part1.rar",
                "size": 8588886016
              }
            ]
          },
          "note": "可選備註"
        }
      ]
    }
  ]
}
```

| 欄位 | 必要 | 說明 |
| --- | --- | --- |
| `releases[].id` | 是 | 主版本識別碼 |
| `releases[].name` | 是 | 顯示名稱 |
| `releases[].major` | 是 | 主版本號，字串（`10.7`、`26`），避免浮點精度問題 |
| `releases[].accent` | 否 | 主版本徽章顏色，`#RRGGBB` |
| `releases[].legacyRecovery` | 否 | 為 `true` 時離線碟改用 Monterey Recovery 引導（Sonoma 及以後） |
| `releases[].online` | 否 | macrecovery 參數：`boardId`、`mlb`、`osType`（`default` / `latest`） |
| `releases[].versions[]` | 是 | 子版本清單，`latest: true` 為預設選取項目 |
| `versions[].offline` | 否 | `kind`（`pkg` / `dmg`）、`url`、`size` |
| `versions[].recovery` | 否 | `parts[]`：`name`、`url`、`size` |
| `versions[].note` | 否 | 備註 |

全部直連使用 `https://`；`size` 為位元組數，用於顯示與下載驗證。舊版 `images[]` 索引已不再被映像頁讀取。

## OCLP 自訂索引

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

也接受 `oclp` / `items` 陣列，以及 `url` / `downloadUrl` 欄位；項目會與 GitHub 發布清單一起顯示。

## 驗證與偵錯

1. 在偏好設定中填入 URL；
2. 點選「測試」，確認連線與 JSON 格式正確；
3. 檢查 `schema` 是否為 `1`，必要欄位是否齊全；
4. 本機可以用任意 JSON 驗證工具檢查語法；
5. 下載後如果 `sha256` 不匹配，先更換鏡像位址，再考慮更新索引。

::: tip 自建索引
把 JSON 放在任意 HTTPS 靜態伺服器即可。主題 zip 與映像檔案可以放在同一網域下；跨網域下載通常不受限制，但需要伺服器允許直接存取。
:::
