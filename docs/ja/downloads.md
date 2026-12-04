---
title: QuickEFI をダウンロード
description: QuickEFI デスクトップ版（Windows、macOS、Linux）のダウンロード、要件、インストール手順。
---

# QuickEFI をダウンロード

QuickEFI は無料のオフライン OpenCore ブート設定ツールです。デスクトップ版は GitHub Actions がソースからビルドしており、macOS のインストールイメージは含みません。

## 安定版

正式版は GitHub Releases で公開されています。お使いのプラットフォームのアーカイブを選択してください。

| プラットフォーム | アーキテクチャ | ファイル | ダウンロード |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [ダウンロード](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal（Intel / Apple Silicon） | `QuickEFI-macOS-universal.zip` | [ダウンロード](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [ダウンロード](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> 直リンクは最新の安定版を指します。404 が返る場合は [Releases](https://github.com/QuickEFI/QuickEFI/releases) で該当するビルドを選んでください。

## ベータ版

main ブランチへの push ごとに `beta` Release が再ビルドされます。最新の変更を含みますが不安定な場合があります。問題が起きたときは、まず安定版に戻して確認してください。

[ベータ版をダウンロード](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## システム要件

- **Windows**：Windows 10 1809 以降、または Windows 11（x64）。
- **macOS**：macOS 10.15 Catalina 以降（Intel / Apple Silicon）。
- **Linux**：GTK 3 が利用できる x64 デスクトップ環境（多くのディストリビューションに標準搭載）。
- EFI の生成、イメージのダウンロード、USB への書き込みには追加のディスク容量が必要です。

::: info プラットフォームごとの違い
Windows が最も検証されています。macOS と Linux でも設定と EFI 生成は可能ですが、パーティション操作と USB ポートスキャンは実機で十分に検証されていません。ESP の操作、書き込み、USB ポートスキャンには Windows の使用を推奨します。
:::

## インストール

### Windows

1. `QuickEFI-Windows-x64.zip` を展開します。
2. `quickefi.exe` を実行します。初回起動時に SmartScreen の警告が出た場合は、「詳細情報 → 実行」を選択してください。

### macOS

1. `QuickEFI-macOS-universal.zip` を展開し、`QuickEFI.app` を「アプリケーション」フォルダへドラッグします。
2. 初回起動が Gatekeeper に止められた場合は、アプリを右クリックして「開く」を選ぶか、「システム設定 → プライバシーとセキュリティ」で許可します。

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## ダウンロード後の確認

- ファイル名が上の表と一致し、アーカイブ内に不要な実行ファイルがないことを確認してください。
- Release ページにはその版のコミットとビルド番号が記載されています。アプリの「このアプリ」画面のバージョンと照合できます。
- 第三者のミラーから取得した場合は、GitHub Releases の成果物を正としてください。

## macOS インストーラも必要ですか？

QuickEFI は EFI のみを生成し、macOS インストーラは提供しません。イメージの直リンク、書き込み手順、DMG/ISO/CDR 変換は[イメージ](https://efires.opkg.cn/downloads)を参照してください。

ソースからビルド・監査する場合は[ソースからビルド](/ja/reference/build)を参照してください。
