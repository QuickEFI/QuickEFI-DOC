# ソースからのビルド

QuickEFI は Flutter で書かれており、デスクトップ版が主要ターゲットです。CI は Flutter **3.41.9**（stable）に固定されているため、ローカル開発でも同じバージョンを使用することをおすすめします。

## 環境要件

| 項目 | 要件 |
| --- | --- |
| Flutter | 3.41.x（CI は 3.41.9 を使用） |
| Dart SDK | Flutter に付属。`pubspec.yaml` は `>=3.2.3 <4.0.0` を要求 |
| Windows | Visual Studio 2022（「C++ によるデスクトップ開発」を選択） |
| macOS | Xcode と CocoaPods |
| Linux | 各ディストリビューションの GTK/Clang ビルド依存関係 |

## クローンと実行

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 実行
flutter run -d windows   # または macos / linux
```

## リリースビルド

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

成果物の場所：

- Windows：`build/windows/x64/runner/Release/`
- macOS：`build/macos/Build/Products/Release/`
- Linux：`build/linux/x64/release/bundle/`

## Visual Studio のツールチェーンがない Windows

Visual Studio の「C++ によるデスクトップ開発」ワークロードをインストールしていない場合は、リポジトリのスクリプト（NMake + ポータブル CMake）を使用できます：

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

`flutter clean` を実行した後は、先に一度 `flutter build windows --debug` を実行して `windows/flutter/ephemeral/generated_config.cmake` を生成してから、スクリプトでビルドする必要があります。

## 検証

```bash
flutter analyze
flutter test
```

コミット前には少なくとも analyze と関連するテストの成功を確保してください。Windows デスクトップの変更を含む場合は、Debug ビルドを一度完了し、実際に起動して確認する必要があります。

## ディレクトリ構造

```text
lib/
├─ application/        アプリシェル、ナビゲーションレジストリ、ブート生成の共有状態
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           設定ウィザード、SSDT、USB、EDID、ブート生成、テーマ
│  ├─ tools/           イメージ管理、パーティションマウント、ブート管理
│  ├─ manual/          EFI 設定項目と詳細エディタ
│  ├─ hardware/        ハードウェア情報と互換性の画面
│  └─ shared/          共通 UI コンポーネント
├─ utils/
│  ├─ config/          設定モデル、ルールエンジン、エクスポートパイプライン
│  ├─ hardware/        ハードウェア収集、SSDT の生成と編集
│  ├─ image/           イメージインデックス、ダウンロード、USB 列挙と書き込み
│  ├─ storage/         ESP の列挙/マウントと EFI のデプロイ
│  ├─ theme/           OpenCore テーマのインストールと作成
│  └─ update/          OpenCore/Kext/OCLP とランタイムリソース
assets/
├─ acpi/               内蔵プリセット SSDT
├─ kexts/              Kext 圧縮パッケージ
├─ OpenCore/           ブートの基本ファイル
├─ branding/           ブランドロゴ（SVG/PNG）
└─ data/               プラットフォームテンプレート、互換性データ、FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## ドキュメントサイト

このドキュメントサイトは VitePress を使用し、[QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) に別途置かれています：

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # ローカルプレビュー
npm run docs:build    # 静的サイトの生成
```

`main` へプッシュすると、GitHub Actions がビルドして GitHub Pages へデプロイします。
