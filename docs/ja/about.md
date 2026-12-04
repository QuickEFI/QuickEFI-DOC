# QuickEFI について

QuickEFI は無料のオフライン OpenCore ブート設定ツールで、一般ユーザーでもハードウェア認識から EFI 生成までの一連の流れを完了できることを目標としています。

これは [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool) から fork したもので、その設定ルールと OpenCore/Dortania の推奨手順を踏襲し、機能を三つのセクションに再編成しています。

- **ハードウェア情報**：CPU、マザーボード、GPU、サウンドカード、ネットワークカード、WiFi、Bluetooth、ディスク、USB コントローラー、ディスプレイ。
- **ブート生成**：設定ウィザード、SSDT カスタマイズ、USB カスタマイズ、EDID カスタマイズ、ブート生成、テーマ管理、履歴。
- **ユーティリティ**：イメージ管理、OCLP パッチ、リソース更新、パーティションマウント、ブート管理、よくある質問。

## プロジェクトリンク

- [QuickEFI メインリポジトリ](https://github.com/QuickEFI/QuickEFI)
- [最新リリース](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [問題報告](https://github.com/QuickEFI/QuickEFI/issues)
- [ドキュメントリポジトリ](https://github.com/QuickEFI/QuickEFI-DOC)

## 上流とライセンス

QuickEFI の設定ルールと過去バージョンは [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool) に由来し、原プロジェクトの著作権は © 2024 JeoJay に帰属します。

本プロジェクトは [GNU Affero 一般公衆ライセンス第 3 版（AGPL-3.0）](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE) で公開されています：

- 自由に使用、改変、再配布できます。
- 元の著作権表示とライセンス表示を保持する必要があります。
- 改変したバージョンは同じライセンスでソースコードを提供する必要があります。

上流のバージョンのみを使用したい場合は [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool) を参照してください。

## 関連プロジェクト

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg)：ブートと設定の仕様
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/)：インストールとトラブルシューティングのガイド
- [USBToolBox](https://github.com/USBToolBox/tool)：USB ポートマッピングと UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen)：iGPU インターフェースと EDID 注入
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)：旧モデル向けパッチ

## ドキュメントサイト

本サイトは [VitePress](https://vitepress.dev/) で構築されており、ソースコードは [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC) にあります。`main` へプッシュすると GitHub Actions により自動でデプロイされます。

ドキュメントの誤りを見つけた場合や事例を追加したい場合は、ドキュメントリポジトリで Issue または Pull Request を送ってください。

::: warning 免責事項
Hackintosh（ハッキントッシュ）のインストールにはリスクがあり、データの損失やシステムが起動しなくなる可能性があります。ご自身でデータをバックアップし、そのリスクを負ってください。QuickEFI はどのようなハードウェア構成でも macOS が起動することを保証するものではありません。
:::
