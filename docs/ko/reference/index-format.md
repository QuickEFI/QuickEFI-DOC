# 리소스 소스와 인덱스 형식

테마와 OCLP 사용자 지정 소스는 환경 설정 → 「리소스 소스」의 URL에서 가져옵니다. 이미지 인덱스에는 내장 기본 주소(`efires.opkg.cn`)가 있으며 사용자 지정도 가능합니다. 형식은 모두 JSON이고 `schema`는 현재 `1`입니다. 각 항목은 앱 안에서 연결과 형식을 바로 「테스트」할 수 있습니다.

## 공통 규칙

- 인덱스는 UTF-8로 인코딩된 JSON 객체여야 합니다.
- 최상위 `schema`는 `1`입니다.
- 다운로드 주소는 `https://`를 지원하며, GitHub 가속이 필요하면 가속 프리픽스를 구성할 수 있습니다.
- `sha256`이 있는 항목은 다운로드 후 검증하며, 검증에 실패하면 설치하지 않습니다.
- 배열 필드에서 여러 다운로드 주소를 허용하는 경우 순서대로 대체합니다.

## 테마 인덱스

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
      "description": "어두운 부팅 테마",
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

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `id` | 예 | 고유 식별자 |
| `name` | 예 | 표시 이름 |
| `author` | 아니요 | 작성자 |
| `version` | 아니요 | 버전 번호 |
| `description` | 아니요 | 소개 |
| `preview` | 아니요 | 미리보기 이미지 주소 |
| `download` | 예 | 테마 zip 다운로드 주소 |
| `mirrors` | 아니요 | 예비 다운로드 주소 |
| `sha256` | 아니요 | 파일 검증 값 |
| `size` | 아니요 | 파일 크기(바이트) |
| `variant` | 예 | `PickerVariant`에 기록할 값이며 보통 `Vendor\Name` |
| `tags` | 아니요 | 분류 태그 |

테마 zip의 압축을 풀면 `Resources/Image/<Vendor>/<Name>/*.icns`(`.png`도 허용)가 포함되어야 하며, 선택적으로 `Resources/Font`, `Resources/Audio`, `Resources/Label`을 포함할 수 있습니다.

## 이미지 인덱스

이미지 관리는 `releases` 구조를 사용하며 리소스 사이트 `https://efires.opkg.cn/data/releases.json`과 같은 소스입니다. 사용자 지정 주소를 입력하지 않으면 클라이언트가 리소스 사이트, GitHub raw, 로컬 캐시 순으로 시도하고 마지막으로 내장 인덱스로 대체합니다.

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
          "note": "선택 메모"
        }
      ]
    }
  ]
}
```

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `releases[].id` | 예 | 주요 버전 식별자 |
| `releases[].name` | 예 | 표시 이름 |
| `releases[].major` | 예 | 주요 버전 번호, 문자열(`10.7`, `26`)로 부동 소수점 정밀도 문제를 피함 |
| `releases[].accent` | 아니요 | 주요 버전 배지 색상, `#RRGGBB` |
| `releases[].legacyRecovery` | 아니요 | `true`이면 오프라인 디스크가 Monterey Recovery 부팅을 사용(Sonoma 이후) |
| `releases[].online` | 아니요 | macrecovery 파라미터: `boardId`, `mlb`, `osType`(`default` / `latest`) |
| `releases[].versions[]` | 예 | 하위 버전 목록, `latest: true`가 기본 선택 항목 |
| `versions[].offline` | 아니요 | `kind`(`pkg` / `dmg`), `url`, `size` |
| `versions[].recovery` | 아니요 | `parts[]`: `name`, `url`, `size` |
| `versions[].note` | 아니요 | 메모 |

모든 직접 링크는 `https://`를 사용합니다. `size`는 바이트 수이며 표시와 다운로드 검증에 사용됩니다. 구버전 `images[]` 인덱스는 더 이상 이미지 페이지에서 읽지 않습니다.

## OCLP 사용자 지정 인덱스

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "자체 미러"
    }
  ]
}
```

`oclp` / `items` 배열과 `url` / `downloadUrl` 필드도 허용됩니다. 항목은 GitHub 릴리스 목록과 함께 표시됩니다.

## 검증과 디버깅

1. 환경 설정에 URL을 입력합니다.
2. 「테스트」를 클릭해 연결과 JSON 형식이 올바른지 확인합니다.
3. `schema`가 `1`인지, 필수 필드가 모두 있는지 확인합니다.
4. 로컬에서는 아무 JSON 검증 도구로 문법을 확인할 수 있습니다.
5. 다운로드 후 `sha256`이 일치하지 않으면 먼저 미러 주소를 바꾸고, 그다음 인덱스 갱신을 고려하세요.

::: tip 자체 인덱스
JSON을 임의의 HTTPS 정적 서버에 두면 됩니다. 테마 zip과 이미지 파일을 같은 도메인에 둘 수 있으며, 교차 출처 다운로드는 보통 제한되지 않지만 서버가 직접 접근을 허용해야 합니다.
:::
