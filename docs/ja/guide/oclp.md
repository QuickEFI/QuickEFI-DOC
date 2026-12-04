# OCLP パッチ

OpenCore Legacy Patcher（OCLP）は、旧モデルやサポート対象外の新しいハードウェアで、比較的新しい macOS 上の機能を復活させるために使用します。QuickEFI は OCLP 関連のリソースと設定を準備する役割を担い、パッチ自体は macOS 上で OCLP を実行して完了する必要があります。

## このページでできること

- OCLP の各ブランチと対応する KDK バージョンを一覧表示します。
- カスタム OCLP インデックスを設定します。
- GitHub の高速化プレフィックスを設定します。
- バージョンの説明とダウンロード入口を確認します。

## OCLP が必要になる場面

- 旧 Intel iGPU が新しいシステムでハードウェアアクセラレーションを失う。
- 一部の Broadcom/Intel 無線カードはルートパッチによる機能の復活が必要。
- 旧モデルでモデルチェックを回避する、または GPU ドライバを復活させる必要がある。
- OCLP の KDK 方式で Metal 関連の機能を扱う。

設定ウィザードで OCLP が必要な WiFi 方式を選択すると、関連するドライバ、SIP、AMFI、ブート引数、カーネルブロック項目が連動します。これらの設定はパッチの準備にすぎず、OCLP 自体の代わりにはなりません。

## 推奨する流れ

1. QuickEFI でプラットフォームと WiFi/GPU 関連の設定を完了し、EFI を生成します。
2. macOS をインストールし、システムが起動できることを確認します。
3. macOS 上で対応するバージョンの OCLP をダウンロードして実行します。
4. OCLP の指示に従ってルートパッチをインストールします。
5. 再起動後、GPU アクセラレーション、WiFi、Bluetooth などの機能を検証します。

::: warning まず起動できてから、パッチを当てる
起動可能な EFI がない状態で先に OCLP パッチを当てないでください。パッチはシステムボリュームを変更するため、問題が起きたときにロールバックまたは再インストールできる必要があります。
:::

## カスタムインデックス

環境設定 →「リソースソース」で OCLP インデックスの URL を設定できます。形式は JSON（`schema = 1`）です：

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自前のミラー"
    }
  ]
}
```

`oclp` / `items` 配列、および `url` / `downloadUrl` フィールドも受け付けます。項目は GitHub のリリース一覧と一緒に表示されます。

## 関連リンク

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [OCLP ドキュメント](https://dortania.github.io/OpenCore-Legacy-Patcher/)
