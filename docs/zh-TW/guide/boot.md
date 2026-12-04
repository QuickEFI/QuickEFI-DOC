# 引導管理

引導管理用於維護已掛載 ESP 中的 EFI，以及調整 UEFI 開機順序。

## 檢視 EFI

掛載 ESP 後，頁面會列出 `EFI` 目錄結構：

- `EFI/BOOT/BOOTx64.efi`：預設引導入口；
- `EFI/OC/`：OpenCore 設定、驅動、ACPI 與資源；
- `EFI/Microsoft/`：Windows 引導目錄（如果存在）。

可以在頁面中開啟目錄，或直接備份整個 `EFI` 目錄。

## 備份與刪除 EFI/OC

- **備份**：把目前 `EFI/OC` 複製到指定位置，或依時間戳產生備份；
- **刪除**：移除 `EFI/OC`，用於清理損壞的設定。

::: danger 刪除前先備份
刪除 `EFI/OC` 後，OpenCore 將無法開機。確保你有可恢復的備份或可開機的隨身碟。
:::

## UEFI 開機項目

Windows 下透過 `bcdedit` 列出 UEFI 開機項目，可以把 OpenCore 設為優先：

1. 開啟**引導管理**；
2. 查看目前開機項目清單；
3. 選擇包含 OpenCore 的項目，設為優先；
4. 重新開機驗證。

也可以直接使用 Windows 的 `bcdedit /enum firmware` 查看原始項目。不同主機板的開機項目名稱可能不同，通常包含 `OpenCore`、`EFI` 或磁碟型號。

## 雙系統注意

- 只覆寫 `EFI/BOOT` 與 `EFI/OC`，不要刪除 `EFI/Microsoft`；
- 如果 Windows 開機項目遺失，可以在 Windows 中執行開機修復，或重新建立 UEFI 開機項目；
- 調整開機順序後，如果 OpenCore 無法開機，可以在 BIOS 開機選單中暫時選擇 Windows。

## 相關頁面

- [分割區掛載](./mount.md)：先掛載 ESP。
- [產生引導](./generate.md)：重新寫入 EFI。
- [常見問題](./faq.md)：開機項目與引導疑難排解。
