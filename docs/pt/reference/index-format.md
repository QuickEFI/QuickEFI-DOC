# Fontes e formato do índice

Temas e fontes personalizadas do OCLP são obtidos pela URL em Preferências → “Fontes de recursos”; o índice de imagens tem um endereço padrão integrado (`efires.opkg.cn`) e também pode ser personalizado. O formato é sempre JSON, com `schema` atualmente em `1`. Cada item pode ser testado quanto à conexão e ao formato diretamente no aplicativo.

## Regras gerais

- O índice precisa ser um objeto JSON codificado em UTF-8;
- O `schema` de nível superior é `1`;
- Os endereços de download aceitam `https://`; se precisar de aceleração do GitHub, configure um prefixo de aceleração;
- Entradas com `sha256` são validadas após o download; se a validação falhar, a instalação não ocorre;
- Quando um campo de array permite vários endereços de download, eles são tentados em ordem.

## Índice de temas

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
      "description": "深色引导主题",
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

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `id` | Sim | Identificador único |
| `name` | Sim | Nome de exibição |
| `author` | Não | Autor |
| `version` | Não | Número da versão |
| `description` | Não | Descrição breve |
| `preview` | Não | Endereço da imagem de prévia |
| `download` | Sim | Endereço de download do zip do tema |
| `mirrors` | Não | Endereços alternativos de download |
| `sha256` | Não | Valor de verificação do arquivo |
| `size` | Não | Tamanho do arquivo (bytes) |
| `variant` | Sim | Valor gravado em `PickerVariant`, normalmente `Vendor\Name` |
| `tags` | Não | Tags de categoria |

Depois de descompactado, o zip do tema precisa conter `Resources/Image/<Vendor>/<Name>/*.icns` (também aceita `.png`), e opcionalmente `Resources/Font`, `Resources/Audio` e `Resources/Label`.

## Índice de imagens

O gerenciamento de imagens usa a estrutura `releases`, com a mesma origem do site de recursos `https://efires.opkg.cn/data/releases.json`. Se nenhum endereço personalizado for informado, o cliente tenta em sequência o site de recursos, o GitHub raw e o cache local e, por último, recorre ao índice integrado.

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
          "note": "可选备注"
        }
      ]
    }
  ]
}
```

| Campo | Obrigatório | Descrição |
| --- | --- | --- |
| `releases[].id` | Sim | Identificador da versão principal |
| `releases[].name` | Sim | Nome de exibição |
| `releases[].major` | Sim | Número da versão principal, como string (`10.7`, `26`), para evitar problemas de precisão de ponto flutuante |
| `releases[].accent` | Não | Cor do selo da versão principal, `#RRGGBB` |
| `releases[].legacyRecovery` | Não | Quando `true`, o disco offline passa a usar o Monterey Recovery como boot (Sonoma e posteriores) |
| `releases[].online` | Não | Parâmetros do macrecovery: `boardId`, `mlb`, `osType` (`default` / `latest`) |
| `releases[].versions[]` | Sim | Lista de subversões; `latest: true` define a selecionada por padrão |
| `versions[].offline` | Não | `kind` (`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | Não | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | Não | Observação |

Todos os links diretos usam `https://`; `size` é o número de bytes, usado para exibição e para validação do download. O índice antigo `images[]` não é mais lido pela página de imagens.

## Índice personalizado do OCLP

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

Também são aceitos os arrays `oclp` / `items` e os campos `url` / `downloadUrl`; as entradas são exibidas junto com a lista de releases do GitHub.

## Validação e depuração

1. Preencha a URL nas preferências;
2. Clique em “Testar” e confirme que a conexão e o formato JSON estão corretos;
3. Verifique se o `schema` é `1` e se os campos obrigatórios estão presentes;
4. Localmente, você pode usar qualquer validador de JSON para checar a sintaxe;
5. Se o `sha256` não corresponder após o download, troque primeiro o endereço do espelho e só depois considere atualizar o índice.

::: tip Índice próprio
Basta colocar o JSON em qualquer servidor estático HTTPS. O zip do tema e os arquivos de imagem podem ficar no mesmo domínio; downloads entre domínios normalmente não são restritos, mas o servidor precisa permitir o acesso direto.
:::
