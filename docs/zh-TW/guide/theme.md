# 主題管理

主題管理控制 OpenCore 引導介面的外觀。QuickEFI 支援選擇已下載主題、從主題市集安裝，以及以 GoldenGate 為範本製作主題。

## 三個 TAB

### 選擇主題

- 管理已下載的主題與內建 GoldenGate；
- 套用後把主題名稱寫入 `config.plist` 的 `PickerVariant`；
- 匯出 EFI 時，主題的 `Resources` 會疊加到 `EFI/OC/Resources`。

### 主題市集

從偏好設定 →「資源來源」中的主題清單 URL 取得索引：

1. 瀏覽主題清單，查看預覽圖、作者、版本與標籤；
2. 下載主題包，依索引中的 `sha256` 驗證；
3. 下載失敗時依 `mirrors` 中的鏡像位址回退；
4. 安裝後可在「選擇主題」中套用。

主題索引格式見[資源來源與索引格式](../reference/index-format.md#主題索引)。

### 製作主題

以 GoldenGate 為範本，逐一替換圖示、音訊與字型插槽：

- 圖示位於 `Resources/Image/<Vendor>/<Name>/`，支援 `.icns` 與 `.png`；
- 可選替換 `Resources/Font`、`Resources/Audio`、`Resources/Label`；
- 完成後匯出 zip，可以自行發布或提交到主題索引。

## 主題包結構

主題 zip 解壓縮後至少需要包含：

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

可選目錄：

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

`PickerVariant` 的取值是 `Vendor\Name`，需要與目錄結構一致。

## 套用與匯出

套用主題後：

- `config.plist` 的 `PickerVariant` 被設定為對應值；
- 匯出 EFI 時，主題資源被複製到 `EFI/OC/Resources`；
- 如果啟用了 OpenCanopy，引導介面會使用新主題。

::: tip 先備份原主題
覆寫 `EFI/OC/Resources` 前建議保留原目錄，出現圖示缺失或引導介面異常時可以直接回滾。
:::

## 常見問題

::: details 主題不生效
確認 `PickerVariant` 與主題目錄名稱一致，並檢查 OpenCanopy 驅動與 `Misc/Boot/PickerMode` 設定。部分主題還依賴 `Resources/Font` 中的字型檔案。
:::

::: details 圖示缺失
主題包可能只提供了部分圖示。缺圖時 OpenCore 會回退到預設圖示；重新安裝完整主題包，或補齊 `Resources/Image` 下的檔案。
:::

::: details 下載驗證失敗
索引中的 `sha256` 與檔案不一致，可能是鏡像未同步。換一個 `mirrors` 位址重試，或聯絡索引維護者更新驗證值。
:::
