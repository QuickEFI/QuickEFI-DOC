---
title: QuickEFI 다운로드
description: QuickEFI 데스크톱 앱(Windows, macOS, Linux) 다운로드와 시스템 요구 사항 및 설치 방법.
---

# QuickEFI 다운로드

QuickEFI는 무료 오프라인 OpenCore 부트 설정 도구입니다. 데스크톱 패키지는 GitHub Actions가 소스에서 빌드하며 macOS 설치 이미지를 포함하지 않습니다.

## 안정판

공식 빌드는 GitHub Releases에 게시됩니다. 사용하는 플랫폼의 압축 파일을 선택하세요.

| 플랫폼 | 아키텍처 | 파일 | 다운로드 |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [다운로드](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal(Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [다운로드](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [다운로드](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> 직링크는 최신 안정판을 가리킵니다. 404가 반환되면 [Releases](https://github.com/QuickEFI/QuickEFI/releases)에서 해당 빌드를 직접 선택하세요.

## 베타 빌드

main 브랜치에 푸시할 때마다 `beta` Release가 다시 빌드됩니다. 최신 변경 사항이 포함되지만 불안정할 수 있으므로, 문제가 생기면 먼저 안정판으로 돌아가 확인하세요.

[베타 빌드 다운로드](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## 시스템 요구 사항

- **Windows**: Windows 10 1809 이상 또는 Windows 11, x64.
- **macOS**: macOS 10.15 Catalina 이상, Intel 및 Apple Silicon 지원.
- **Linux**: GTK 3가 있는 x64 데스크톱 환경(대부분의 배포판에 기본 설치).
- EFI 생성, 이미지 다운로드, USB 쓰기에는 추가 디스크 공간이 필요합니다.

::: info 플랫폼별 차이
Windows에서 가장 충분히 검증되었습니다. macOS와 Linux에서도 설정과 EFI 생성은 가능하지만, 파티션 작업과 USB 포트 스캔은 실제 기기에서 충분히 검증되지 않았습니다. ESP 작업, USB 쓰기, 로컬 USB 스캔에는 Windows 사용을 권장합니다.
:::

## 설치

### Windows

1. `QuickEFI-Windows-x64.zip` 압축을 풉니다.
2. `quickefi.exe`를 실행합니다. 첫 실행 시 SmartScreen 경고가 나타나면 「추가 정보 → 실행」을 선택하세요.

### macOS

1. `QuickEFI-macOS-universal.zip` 압축을 풀고 `QuickEFI.app`을 「응용 프로그램」 폴더로 끌어다 놓습니다.
2. 첫 실행이 Gatekeeper에 의해 차단되면 앱을 마우스 오른쪽 버튼으로 클릭해 「열기」를 선택하거나, 「시스템 설정 → 개인 정보 보호 및 보안」에서 허용하세요.

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## 다운로드 후 확인

- 파일 이름이 위 표와 일치하고, 압축 파일 안에 불필요한 실행 파일이 없어야 합니다.
- Release 페이지에 해당 버전의 커밋과 빌드 번호가 표시되며, 앱의 「정보」 화면에 표시되는 버전과 비교할 수 있습니다.
- 제3자 미러에서 받은 파일은 GitHub Releases의 산출물을 기준으로 삼으세요.

## macOS 설치 이미지도 필요한가요?

QuickEFI는 EFI만 생성하며 macOS 설치 패키지를 제공하지 않습니다. 이미지 직링크, USB 쓰기 안내, DMG/ISO/CDR 변환은 [이미지](https://efires.opkg.cn/downloads)를 참고하세요.

직접 빌드하거나 코드를 검토하려면 [소스 빌드](/ko/reference/build)를 참고하세요.
