# 原始碼建置

QuickEFI 使用 Flutter 撰寫，桌面端為主要目標。CI 固定 Flutter **3.41.9**（stable），本機開發建議使用相同版本。

## 環境需求

| 項目 | 需求 |
| --- | --- |
| Flutter | 3.41.x（CI 使用 3.41.9） |
| Dart SDK | 隨 Flutter 提供，`pubspec.yaml` 要求 `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022，勾選「使用 C++ 的桌面開發」 |
| macOS | Xcode 與 CocoaPods |
| Linux | 對應發行版的 GTK/Clang 建置相依套件 |

## 複製與執行

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 執行
flutter run -d windows   # 或 macos / linux
```

## 發布建置

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

產物位置：

- Windows：`build/windows/x64/runner/Release/`
- macOS：`build/macos/Build/Products/Release/`
- Linux：`build/linux/x64/release/bundle/`

## Windows 無 Visual Studio 工具鏈

如果未安裝 Visual Studio 的「使用 C++ 的桌面開發」工作負載，可以使用儲存庫腳本（NMake + 可攜式 CMake）：

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

執行 `flutter clean` 後，需要先跑一次 `flutter build windows --debug` 產生 `windows/flutter/ephemeral/generated_config.cmake`，再使用腳本建置。

## 驗證

```bash
flutter analyze
flutter test
```

提交前至少確保 analyze 與相關測試通過；涉及 Windows 桌面變更的，還應完成一次 Debug 建置並實際啟動檢查。

## 目錄結構

```text
lib/
├─ application/        應用程式外殼、導覽註冊表、產生引導共用狀態
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           設定精靈、SSDT、USB、EDID、產生引導、主題
│  ├─ tools/           映像檔管理、分割區掛載、引導管理
│  ├─ manual/          EFI 設定項目與進階編輯器
│  ├─ hardware/        硬體資訊與相容性介面
│  └─ shared/          統一 UI 元件
├─ utils/
│  ├─ config/          設定模型、規則引擎、匯出管線
│  ├─ hardware/        硬體擷取、SSDT 產生與編輯
│  ├─ image/           映像索引、下載、USB 列舉與寫入
│  ├─ storage/         ESP 列舉/掛載與 EFI 部署
│  ├─ theme/           OpenCore 主題安裝與製作
│  └─ update/          OpenCore/Kext/OCLP 與執行階段資源
assets/
├─ acpi/               內建預設 SSDT
├─ kexts/              Kext 壓縮檔
├─ OpenCore/           引導基礎檔案
├─ branding/           品牌 Logo（SVG/PNG）
└─ data/               平台範本、相容性資料、FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## 文件網站

本文件網站使用 VitePress，單獨存放在 [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC)：

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # 本機預覽
npm run docs:build    # 產生靜態網站
```

推送到 `main` 後由 GitHub Actions 建置並部署到 GitHub Pages。
