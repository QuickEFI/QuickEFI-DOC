# リソースソースとインデックス形式

テーマと OCLP のカスタムソースは、環境設定 →「リソースソース」の URL から取得します。イメージインデックスには内蔵の既定アドレス（`efires.opkg.cn`）があり、カスタマイズも可能です。形式はすべて JSON で、`schema` は現在 `1` です。各項目はアプリ内で接続と形式を直接「テスト」できます。

## 共通ルール

- インデックスは UTF-8 エンコードの JSON オブジェクトである必要があります。
- トップレベルの `schema` は `1` です。
- ダウンロードアドレスは `https://` に対応しています。GitHub の高速化が必要な場合は高速化プレフィックスを設定できます。
- `sha256` を含む項目はダウンロード後に検証され、検証に失敗した場合はインストールされません。
- 配列フィールドで複数のダウンロードアドレスを許容する場合、順番にフォールバックします。

## テーマインデックス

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
      "description": "ダークテーマ",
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

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `id` | はい | 一意の識別子 |
| `name` | はい | 表示名 |
| `author` | いいえ | 作者 |
| `version` | いいえ | バージョン番号 |
| `description` | いいえ | 概要 |
| `preview` | いいえ | プレビュー画像のアドレス |
| `download` | はい | テーマ zip のダウンロードアドレス |
| `mirrors` | いいえ | 予備のダウンロードアドレス |
| `sha256` | いいえ | ファイルの検証値 |
| `size` | いいえ | ファイルサイズ（バイト） |
| `variant` | はい | `PickerVariant` へ書き込む値で、通常は `Vendor\Name` |
| `tags` | いいえ | 分類タグ |

テーマの zip を展開すると、`Resources/Image/<Vendor>/<Name>/*.icns`（`.png` も可）を含む必要があり、任意で `Resources/Font`、`Resources/Audio`、`Resources/Label` を含められます。

## イメージインデックス

イメージ管理は `releases` 構造を使用し、リソースサイト `https://efires.opkg.cn/data/releases.json` と同源です。カスタムアドレスが未入力の場合、クライアントはリソースサイト、GitHub raw、ローカルキャッシュの順に試し、最後に内蔵インデックスへフォールバックします。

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
                "name": "macOS Tahoe 26.4 恢复版.part1.rar",
                "url": "https://shared.pika.net.cn/…/part1.rar",
                "size": 8588886016
              }
            ]
          },
          "note": "任意のメモ"
        }
      ]
    }
  ]
}
```

| フィールド | 必須 | 説明 |
| --- | --- | --- |
| `releases[].id` | はい | メジャーバージョンの識別子 |
| `releases[].name` | はい | 表示名 |
| `releases[].major` | はい | メジャーバージョン番号。浮動小数点の精度問題を避けるため文字列（`10.7`、`26`） |
| `releases[].accent` | いいえ | メジャーバージョンのバッジ色、`#RRGGBB` |
| `releases[].legacyRecovery` | いいえ | `true` の場合、オフラインディスクのブートを Monterey Recovery に切り替え（Sonoma 以降） |
| `releases[].online` | いいえ | macrecovery のパラメータ：`boardId`、`mlb`、`osType`（`default` / `latest`） |
| `releases[].versions[]` | はい | サブバージョンの一覧。`latest: true` が既定の選択項目 |
| `versions[].offline` | いいえ | `kind`（`pkg` / `dmg`）、`url`、`size` |
| `versions[].recovery` | いいえ | `parts[]`：`name`、`url`、`size` |
| `versions[].note` | いいえ | メモ |

すべての直リンクは `https://` を使用します。`size` はバイト数で、表示とダウンロードの検証に使用されます。旧形式の `images[]` インデックスは、イメージページでは読み込まれなくなりました。

## OCLP カスタムインデックス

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

## 検証とデバッグ

1. 環境設定に URL を入力します。
2. 「テスト」をクリックし、接続と JSON の形式が正しいことを確認します。
3. `schema` が `1` か、必須フィールドが揃っているかを確認します。
4. ローカルでは任意の JSON 検証ツールで構文を確認できます。
5. ダウンロード後に `sha256` が一致しない場合は、まずミラーアドレスを変更し、その後でインデックスの更新を検討してください。

::: tip 自前のインデックス
JSON を任意の HTTPS 静的サーバーに置くだけです。テーマ zip とイメージファイルは同じドメインに置けます。クロスオリジンのダウンロードは通常制限されませんが、サーバーが直接アクセスを許可している必要があります。
:::
