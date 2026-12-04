---
title: 更新履歴
description: QuickEFI と上流の RapidEFI の過去バージョンの更新記録。
---

# 更新履歴

> このページは上流 RapidEFI の履歴記録をそのまま掲載しています。QuickEFI が fork して以降の変更は [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases) を参照してください。


## RapidEFI-Pro-v5.0.0 (OpenCore-v1.0.7 ベース) -- 2026-6-29

### 新機能

1. 第 3 世代以前の旧プラットフォームのサポートと、EFI の自動設定機能を追加しました。

2. 別マシンのハードウェア情報の読み込み機能を追加しました。ハードウェアレポートと ACPI テーブルのディレクトリをドラッグまたは選択でき、別の PC 上で対象マシンの情報を読み込んで EFI を自動生成できます。

3. 設定項目の分類表示を追加しました。ブート引数、任意の Kexts、任意の設定を用途別に分類し、対応する引数と機能の説明を補足して、すばやく検索・選択できるようにしました。

4. EFI 自動設定の個別設定を追加しました。出力前に目標の macOS バージョン、SMBIOS、サウンドカードのレイアウト ID、Above 4G Decoding、CPU の種類、プラットフォーム種別、SSDT の方式を調整できます。CPU の種類、プラットフォーム種別、プラットフォーム情報は既定でハードウェア認識の結果から自動的に一致させ、認識のずれや特殊なハードウェアの場合は手動で調整できるため、自動化の効率と個別設定の両方のニーズに応えます。

5. 完全な SSDT 自動カスタマイズ機能を追加しました。SSDT ツールチェーンを内蔵し、ACPI テーブルに応じてプラットフォームパッチを選択し、カスタマイズした SSDT を生成して EFI へ自動でマージして書き込みます。

6. 非互換 PCI デバイスの自動処理機能を追加しました。デバイス無効化用の SSDT を生成でき、偽装が必要な GPU には対応する SSDT 偽装パッチを生成します。

7. Intel iGPU のインターフェースカスタマイズを追加しました。Framebuffer の設定に応じて con インターフェース、インデックス番号、Bus ID、インターフェースの種類を設定でき、よく使う参考例も提供します。

8. SMBIOS 設定と詳細な説明を追加しました。各モデルが対応する macOS の範囲、適用できる GPU の方式、特別な注意事項を確認できます。

9. Booter Quirks の任意設定を追加しました。複数の EB 停止修正案を提供し、各 Booter Quirks を手動で調整することもできます。

10. Microsoft Surface シリーズのドライバと SSDT、HP の ACPI Patch、HEDT サーバープラットフォーム向けの SSDT-APIC 推奨パッチを追加しました。

11. ハイブリッドアーキテクチャ CPU 向けの `ctrsmt=full` P コア/E コア スケジューリング引数を追加しました。

12. 独立した「SSDT カスタマイズ」ツールとガイドの入口を追加し、プラットフォームパッチ、サウンドカードパッチ、GPU 偽装、デバイス無効化、輝度パッチなどの分類説明と操作の参考を提供します。

### 機能改善

1. macOS バージョンと SMBIOS モデルの連動を最適化し、目標の macOS に応じて互換モデルを自動で絞り込んで推奨します。SMBIOS を切り替えると、サポートされるシステムバージョンへ自動で調整されます。

2. ハードウェア情報の自動設定範囲を最適化し、CPU、ブランド、マザーボード、iGPU、内蔵ネットワークカード、ストレージコントローラー、Bluetooth デバイスの自動設定を補いました。

3. ハードウェアの互換性分析と表示を最適化し、GPU、複数 GPU、ネットワークカード、WiFi、Bluetooth、ディスク、NVMe、ストレージコントローラーの互換性のヒントを充実させました。

4. AMD プラットフォームの認識と設定ルールを最適化し、マザーボードのチップセット、NVMe、iGPU、AMD Legacy プラットフォームの互換性処理を補いました。

5. SSDT カスタマイズのフローを最適化し、Windows、macOS、Linux での ACPI テーブルの読み取りに対応するとともに、プラットフォームパッチの推奨、一括処理、カスタマイズガイドを追加しました。

6. 無線ネットワークカードと OCLP の連動を最適化し、Intel、Broadcom、Atheros WiFi でパッチが必要な場合に関連するドライバ、SIP、AMFI、ブート引数、カーネルブロック項目を自動で処理します。Qualcomm WiFi を選択すると対応する Bluetooth ドライバを自動で一致させます。

7. Kext ドライバの依存関係の連動を最適化し、ドライバの組み合わせを選択すると同時に有効化が必要なサブドライバと付随する依存関係を自動で追加し、選択漏れと重複選択を減らします。

8. Intel iGPU の詳細設定を最適化し、インターフェースのカスタマイズと EDID 注入、HDMI ブラックスクリーン、インターフェース修正のオプションが連動するようにしました。

9. サウンドカードと ACPI の設定を最適化し、サウンドカードのレイアウト ID の選択に対応するとともに、HPET IRQ Patch の設定入口を追加しました。

10. EFI 自動設定の出力フローを最適化し、生成の進捗とログの表示を追加しました。出力完了後は EFI ディレクトリを直接開けます。

11. 履歴と EFI 加工のフローを最適化し、異なる設定間でデータが相互に影響するのを減らし、編集の継続と再エクスポートを容易にしました。

12. Intel 第 12 世代以降のプラットフォームにおける CPU 倍率変更ドライバの連動を最適化し、MacPro7,1 モデルを選択すると CPUFriend と CPUFriendDataProvider の付随ドライバを自動で推奨します。


## RapidEFI-v4.1.0 (OpenCore-v1.0.6 ベース) -- 2025-10-19

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（AMD Ryzen の iGPU ユーザーは自身で追加する必要があります。非常に重要です！！！）

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.OpenCore 1.0.6 の最新開発版へアップグレードしました（ツールの基本 kexts も同期して更新）。

- 3.dGPU の設定セクションを追加し、一部の GPU に必要なブート引数と任意の Kexts をすばやく見つけられるようにしました。

- 4.Bluetooth の設定セクションを追加し、よく使う Bluetooth の種類（Qualcomm Bluetooth を含む）を追加して、Bluetooth ドライバを個別に設定できるようにしました。

- 5.【その他の修正】->【UEFI 設定】を追加し、一部のプラットフォームで OpenCore のブート UI が表示されない問題を修正しました。

- 6.【その他の修正】->【Kernel 設定】->電源管理を無効化するオプションを追加し、一部のプラットフォームで電源管理に起因する起動クラッシュを修正しました。

- 7.【WiFi ドライバ】-> USB WiFi に必要な WiFi ドライバを追加しました。

- 8.【Intel WiFi】ドライバの分類を調整し、itlwm.kext の任意選択を追加しました（主に macOS Tahoe 26 向け）。

- 9.【Broadcom WiFi】ドライバの分類を調整し、BCM4331、BCM43224 などの旧 Broadcom 無線カードに対応しました。

- 10.【Qualcomm WiFi】ドライバを調整し、選択した macOS バージョンに応じて対応するドライバを自動で追加します。macOS Mojave 10.14 ～ macOS Sequoia 15 に対応。

- 11.apfs_aligned.efi ドライバを追加しました（Tahoe 26 を選択すると自動で追加）。主に一部のプラットフォームで macOS Tahoe 26 のインストール後に FileVault が自動で有効になり、ログインパスワードが誤っていると表示される問題を修正します。

- 12.ブート引数のセクションに一部のよく使う引数を追加し、UI を調整して、引数とヘルプ説明を同時に表示するようにしました。

- 13.任意の kexts ドライバの UI を調整し、引数と Kext のヘルプ説明を同時に表示するようにしました。

- 14.iGPU 設定セクションで、ディスプレイ EDID を改善し、現在の EDID を自動で注入するようにしました。

- 15.特殊なマザーボードのセクションに、B150、B250 OEM マザーボードのオプションを追加しました。

- 16.「macOS Tahoe 26」簡易ガイドを追加しました。

- 17.その他の既知の問題の改善と修正。

## RapidEFI-v4.0.0 (OpenCore-v1.0.5 ベース) -- 2025-7-19

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.macOS Tahoe 26 に対応し、OpenCore を最新の 1.0.5 正式版へ更新、Kexts も同期して更新。

   - USBInjectAll-v1.0、macOS Tahoe 26 に対応

   - USBToolBox to 1.2.0、macOS Tahoe 26 に対応

- 3.AppleALC 1.9.5 の layout-id 検索データベースへ更新しました。

- 4.デスクトップ版における第 10 世代 iGPU の ID 計算の誤りを修正しました。

- 5.ハードウェア情報検出ツール（hdinfo-v0.5.exe）を強化しました。
     - Hackintosh のほとんどのサウンドカード型番の検出、一部 NVMe SSD の非互換検出（非互換は赤で表示）に対応し、PCI デバイスの ACPI パスと PCI パスの取得、ディスプレイ EDID の取得に対応しました。
     - Hackintosh でよく使う基本 BIOS 設定の検出と提案（セキュアブート、CSM、Resizable BAR、Above 4G Decoding、AHCI）。単体で必要な場合は自身でダウンロードできます。
- 6.その他の改善と修正


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (OpenCore-v1.0.4 ベース) -- 2025-3-30

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。
- 2.ディスプレイ EDID の入力 UI を追加し、テキスト入力欄から EDID データを手動入力または貼り付けできるようにしました。
- 3.「ツールとガイド」-「OCLP-X パッチ」セクションを追加し、OCLP 専用の改修版ガイド（Intel WiFi パッチ対応）を追加しました。
    - [JeoJay による OpenCore Legacy Patcher 改修版](https://github.com/JeoJay127/OCLP-X/releases)をクリックしてアクセスし、改修版の OpenCore-Patcher.pkg をダウンロードできます。

- 4.ハードウェア情報検出データベースを追従・改善し、さまざまなハードウェアの認識能力を強化して、デバイス互換性検出の精度を高めました。有線ネットワークカードの Kext 自動一致のヒントなども含みます。
- 5.ハードウェア情報検出ツール（hdinfo-v0.4.exe）を強化しました。
     - Hackintosh のほとんどのサウンドカード型番の検出、一部 NVMe SSD の非互換検出（非互換は赤で表示）に対応し、PCI デバイスの ACPI パスと PCI パスの取得、ディスプレイ EDID の取得に対応しました。
     - Hackintosh でよく使う基本 BIOS 設定の検出と提案（セキュアブート、CSM、Resizable BAR、Above 4G Decoding、AHCI）。単体で必要な場合は自身でダウンロードできます。
- 6.その他の改善と修正


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (OpenCore-v1.0.4 ベース) -- 2025-3-9

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。
- 2.OpenCore-v1.0.4 Release 版へ更新。Kexts も同期して更新し、AppleALC の layout データベースを更新しました。
- 3.ハードウェア情報検出ツール（hdinfo-v0.3.exe）を強化しました。
     - Hackintosh のほとんどのサウンドカード型番の検出、一部 NVMe SSD の非互換検出（非互換は赤で表示）に対応し、PCI デバイスの ACPI パスと PCI パスの取得、ディスプレイ EDID の取得に対応しました。
     - Hackintosh でよく使う基本 BIOS 設定の検出と提案（セキュアブート、CSM、Resizable BAR、Above 4G Decode、AHCI）。単体で必要な場合は自身でダウンロードできます。
- 4.その他の改善と修正

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (OpenCore-v1.0.3 ベース) -- 2025-3-2

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.ハードウェア情報検出ツール（hdinfo-v0.2.exe）を強化し、PCI デバイスの ACPI パスと PCI パスの取得、ディスプレイ EDID の取得に対応しました。
     Hackintosh でよく使う基本 BIOS 設定の検出と提案（セキュアブート、CSM、Resizable BAR、Above 4G Decode、AHCI）。単体で必要な場合は自身でダウンロードできます。
- 3.Hackintosh のほとんどのサウンドカード型番の検出、一部 NVMe SSD の非互換検出（非互換は赤で表示）に対応しました。
- 4.Rapid ツールに hdinfo-v0.2.exe のハードウェア情報検出ツールを統合しました。
- 5.一部 kexts の更新と問題の修正。
- 6.その他の改善と修正

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (OpenCore-v1.0.3 ベース) -- 2025-1-27

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.サウンドカードの IRQ 競合を修正する ACPI パッチを追加しました（SSDT-HPET 一式とそのパッチは不要です）。

- 3.AMFIPass.kext とブート引数 amfi=0x80 の連動を解除し、既定で AMFIPass.kext を追加しないようにしました。詳細は【任意の Kext】の説明を参照してください。

- 4.ブート引数 amfi=0x80 と ipc_control_port_options=0 のチェックを外しても反映されない問題を修正しました。

- 5.第 6 世代デスクトップ HD530 iGPU を HD620 に偽装する際のプラットフォーム ID の入力誤りを修正しました。

- 6.ハードウェア検出情報を強化し、PCI デバイスの ACPI パスと PCI パスの取得、ディスプレイ EDID の取得に対応しました（現在はハードウェア情報検出ツールとして独立しており、RapidEFI ツールにはまだ統合されていません）。

- 7.その他の改善と修正

## RapidEFI-v3.5.0 (OpenCore-v1.0.3 ベース) -- 2024-12-15

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.【EFI 加工】で EFI を再エクスポートすると CPU ID の偽装が失われる問題を修正しました。

- 3.Intel 第 15 世代 Arrow Lake プラットフォームの Ultra 対応を追加しました。

  - SSDTTime で抽出・カスタマイズしたもの（RTCAWAC、EC、USBX、PLUG、SBUS）を使用し、ツールが生成する EFI->ACPI ディレクトリ配下のプリセット SSDT をすべて置き換えることを強く推奨します！！！

- 4.その他の改善と修正


## RapidEFI-v3.4.0 (OpenCore-v1.0.3 ベース) -- 2024-12-8

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.OpenCore を最新の 1.0.3 へ更新し、Kexts も同期して更新しました。

- 3.AppleALC 1.9.3 の layout-id 検索データベースへ更新しました。

- 4.その他の改善と修正

## RapidEFI-v3.3.0 (OpenCore-v1.0.2 ベース) -- 2024-11-18

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

    - 関連する支援が必要な場合は、[ヘルプ説明](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)を参照してください。

- 2.Windows 版でプログラム終了時にフリーズする、または終了が遅い問題を修正しました。

- 3.一部の Kext のバイナリが欠落する問題を修正しました。

- 4.その他の改善と修正

## RapidEFI-v3.2.0 (OpenCore-v1.0.2 ベース) -- 2024-11-5

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

- 2.AppleALC 1.9.2 の layout-id 検索データベースへ更新しました（AMD Ryzen 専用の AppleALC 1.9.3 でサウンドカードの問題を修正）。

- 3.Sequoia 15 での Intel WiFi サポートを追加しました（チェックを入れると、システムへ入ってから OCLP の Intel 専用版 2.1.x でパッチを当てて再起動するだけで済みます）。

- 4.作者による NootRX ドライバの更新状況に応じて、このドライバを追加するロジックを改善し、チェックを入れても既定で WhateverGreen.kext を追加しないようにしました。

- 5.MacPro7,1 モデルを選択した場合、Navi コアのドライバ不要な AMD カードでは WhateverGreen.kext を外すことができ、ブラックスクリーンの問題を減らせます。

- 6.テーマパッケージのサイズを削減しました（テーマパッケージを含む EFI の圧縮ファイルが約 6M まで縮小）。

- 7.その他の改善と修正


## RapidEFI-v3.1.0 (OpenCore-v1.0.1 ベース) -- 2024-9-1

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

- 2.AppleALC 1.9.1 の layout-id 検索データベースへ更新しました。

- 3.既知の問題を修正しました。

   - Big Sur 11 で Broadcom 無線カードに必要な BrcmBluetoothInjector.kext の設定問題を修正しました。
   - Celeron または Pentium プロセッサの hfs 設定問題を修正しました。
   - その他の改善と修正。

## RapidEFI-v3.0.0 (OpenCore-v1.0.1 ベース、現行の最新版) -- 2024-8-13

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除しました（自身で追加する必要があります）！！！

- 2.EFI 加工 - EFI の再編集機能。

   - グラフィカルな簡単なチェック操作で EFI を再編集できます。

- 3.履歴 - EFI の生成と同時に履歴を一つ作成します。

   - 履歴から再編集したり、名前を変更してメモしたり、エクスポートしたりできます。

- 4.UI を全面的に刷新しました。

  - ダークモードに対応。

  - アプリ内のテーマカラーの切り替えに対応。

  - アプリ内のフォントの切り替えに対応。

- 5.既知の問題を修正しました。

## RapidEFI-v2.3.0 (OpenCore-v1.0.0 ベース) -- 2024-6-25

- 1.重要なお知らせ: 著作権上の理由により、現在 NootedRed.kext、NootRX.kext ドライバを削除し、関連する機能もすべて削除しました。

- 2.最新の macOS Sequoia 15 への対応を更新しました。

- 3.Kext ドライバを更新しました。

   - Lilu.kext 1.6.8 版、macOS Sequoia 15 に対応（`-lilubetaall` 引数を追加する必要はありません）。

   - Intel WiFi を 2.3 安定版へ更新。

   - AppleIGC を更新し、macOS Sequoia 15 に対応。

- 4.AMD Vanilla パッチを更新し、最新の macOS Sequoia 15 に対応しました。

- 5.既知の問題を修正しました。


## RapidEFI-v2.2.0 (OpenCore-v1.0.0 ベース) -- 2024-5-17

- 1.OpenCore を 1.0.0 正式版へ更新しました。

- 2.Intel WiFi ドライバを調整し、macOS のバージョンに応じてドライバをチェックして追加するようにしました（既定で複数の WiFi ドライバを追加しなくなり、サイズを削減）。

- 3.ブランドのセクションに Chrome を追加しました（特に Chromebook では注意が必要で、チェックを強く推奨します）。

- 4.AppleALC の最新 layout-id テーブルを更新しました（2024-05-10 v1.9.0）。


## RapidEFI-v2.1.0 (OpenCore-v0.9.9 ベース) -- 2024-5-5

- 1.EFI フォルダを直接出力し、既定で ZIP 圧縮しないようにしました（EFI の出力が 100% 以上高速化され、通常は 3 秒程度で出力できます。特に旧型 PC での高速化が顕著です）。

- 2.AppleALC の最新 layout-id テーブルを更新しました。

- 3.第 10 世代 Ice Lake iGPU で必要になる可能性がある framebuffer ブート引数を追加しました。

- 4.iGPU の高度なインターフェースを追加しました。

    - 主に第 6～10 世代の iGPU に対して、より多くの必須または任意の設定パラメータを提供します。

    - 第 8～10 世代の 400 シリーズ未満のマザーボードに対して、iGPU の HDMI インターフェースのブラックスクリーン防止設定パラメータを提供します。

    - 第 10 世代の 500 シリーズのマザーボードに対して、追加の EDID 注入設定パラメータを提供します（自身のディスプレイの EDID を注入して HDMI インターフェースのブラックスクリーンを修正する必要があります）。

- 5.既知の問題を修正しました。

    - 第 4 世代 Pentium/Celeron の CPU 偽装の問題を修正しました。

    - 第 10 世代 Comet Lake アーキテクチャの U62 CPU に必要な偽装 ID を追加しました。

    - 【ノート PC 関連ドライバ】で同種のドライバが重複する問題を修正しました。



## RapidEFI-v2.0.0 (OpenCore-v0.9.9 ベース)  -- 2024-3-16

- 1.OpenCore 0.9.9 へ更新しました。

- 2.ハードウェア情報の検出を追加し、参考にできるようにしました。

- 3.Intel WiFi ドライバを最新の 14.4 へ更新し、旧バージョンのシステムにも対応しました。旧バージョンシステム用のドライバも同時に追加しているため、Intel ドライバを追加すると EFI のサイズが急増します！

- 4.Broadcom WiFi ドライバを更新し、最新の 14.4 に対応しました（14.x 系のシステムでは、Broadcom WiFi は OCLP でパッチを当てないと正常に使用できない点に注意してください）。

## RapidEFI-v1.3.0 (OpenCore-v0.9.8 ベース)  -- 2024-2-6

- 1.OpenCore 0.9.8 ベース。
