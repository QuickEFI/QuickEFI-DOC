---
layout: home

hero:
  name: QuickEFI
  text: かんたん Hackintosh ブート作成ツール
  tagline: Hackintosh のブートファイルを短時間で作成。ハードウェアに合わせて調整できます。
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: ハードウェア認識
    details: CPU、マザーボード、GPU、サウンドカード、ネットワークカード、Bluetooth、ディスク、ディスプレイを読み取り、macOS との互換性のヒントを提示します。他のマシンのハードウェアレポートの読み込みにも対応しています。
    link: /ja/guide/hardware
    linkText: ハードウェア情報を見る
  - icon:
      src: /icons/sliders.svg
    title: 設定ウィザード
    details: プラットフォーム、プラットフォームコード、macOS バージョンに応じてモデルとドライバを推奨します。簡易モードで十分ですが、詳細モードではすべてのフィールドを編集できます。
    link: /ja/guide/wizard
    linkText: 設定ウィザードを開く
  - icon:
      src: /icons/file-code.svg
    title: SSDT カスタマイズ
    details: 基本パッチはプラットフォームに応じて自動で再計算され、本機の ACPI テーブルの抽出、プリセットテーブルとローカル AML の読み込みに対応し、最終的な EFI にまとめて取り込みます。
    link: /ja/guide/ssdt
    linkText: SSDT について
  - icon:
      src: /icons/usb.svg
    title: USB と EDID
    details: ページ上で USB ポートにチェックを入れて UTBMap.kext を生成します。インターフェースごとにディスプレイの EDID を注入し、HDMI/DP のブラックスクリーンを修正します。
    link: /ja/guide/usb
    linkText: USB をカスタマイズ
  - icon:
      src: /icons/display.svg
    title: テーマ管理
    details: テーママーケットから sha256 で検証済みのテーマをインストールできます。GoldenGate をテンプレートにして独自の OpenCore ブート画面を作ることもできます。
    link: /ja/guide/theme
    linkText: テーマを管理
  - icon:
      src: /icons/package.svg
    title: ユーティリティ
    details: イメージのダウンロードと書き込み、OCLP パッチソース、OpenCore/Kext リソースの更新、ESP マウント、EFI バックアップ、UEFI ブートエントリの管理。
    link: /ja/guide/images
    linkText: ツールを見る
---

## 3 ステップでブートローダーを作成

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. 準備</strong>
    <span>BIOS 設定と目標とする macOS バージョンを確認し、対応プラットフォームのインストーラをダウンロードします。</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. 設定</strong>
    <span>ハードウェアを認識し、ウィザードでプラットフォーム、モデル、ドライバ、SSDT、USB、EDID を選択します。</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. 生成</strong>
    <span>まずディレクトリへ出力して検証し、問題がないことを確認してからバックアップして ESP パーティションへ書き込みます。</span>
  </a>
</div>

## QuickEFI の仕組み

- **オフライン優先**：ハードウェア認識、設定生成、SSDT/EDID の処理はすべて本機で完結し、ハードウェア情報をアップロードしません。
- **過程を検証できる**：各ステップで、書き込まれる設定、ドライバ、パッチを確認でき、生成前に完全なサマリーが表示されます。
- **結果をロールバックできる**：ESP へ書き込む前に `EFI-backup-タイムスタンプ` へバックアップでき、履歴には生成のたびの設定スナップショットが残ります。
- **上流に追従**：RapidEFI の設定ルールと OpenCore/Dortania の推奨手順を踏襲し、OpenCore と Kext リソースを継続的に更新します。
- **オープンソースで無料**：AGPL-3.0 で公開しており、広告も機能の追加課金もありません。

::: warning まずバックアップしてください
QuickEFI はすべてのハードウェアで一度に macOS が起動することを保証するものではありません。生成結果は検証可能な出発点にすぎません。復元できる EFI とインストールメディアを保持し、ディスクへ書き込む前に重要なデータをバックアップしてください。
:::
