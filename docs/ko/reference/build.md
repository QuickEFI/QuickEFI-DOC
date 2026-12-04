# 소스 빌드

QuickEFI는 Flutter로 작성되었으며 데스크톱이 주요 대상입니다. CI는 Flutter **3.41.9**(stable)로 고정되어 있으므로 로컬 개발에서도 같은 버전을 사용하는 것이 좋습니다.

## 환경 요구 사항

| 항목 | 요구 사항 |
| --- | --- |
| Flutter | 3.41.x (CI는 3.41.9 사용) |
| Dart SDK | Flutter와 함께 제공되며, `pubspec.yaml`은 `>=3.2.3 <4.0.0`을 요구 |
| Windows | Visual Studio 2022, 「C++를 사용한 데스크톱 개발」 선택 |
| macOS | Xcode와 CocoaPods |
| Linux | 해당 배포판의 GTK/Clang 빌드 의존성 |

## 클론과 실행

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 실행
flutter run -d windows   # 또는 macos / linux
```

## 릴리스 빌드

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

산출물 위치:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Visual Studio 도구 체인이 없는 Windows

Visual Studio의 「C++를 사용한 데스크톱 개발」 워크로드가 설치되어 있지 않다면 저장소 스크립트(NMake + 포터블 CMake)를 사용할 수 있습니다.

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

`flutter clean`을 실행한 뒤에는 먼저 `flutter build windows --debug`를 한 번 실행해 `windows/flutter/ephemeral/generated_config.cmake`를 생성한 다음 스크립트로 빌드해야 합니다.

## 검증

```bash
flutter analyze
flutter test
```

커밋 전에 최소한 analyze와 관련 테스트가 통과해야 합니다. Windows 데스크톱 변경이 포함된 경우 Debug 빌드를 한 번 완료하고 실제로 실행해 확인해야 합니다.

## 디렉터리 구조

```text
lib/
├─ application/         앱 셸, 내비게이션 레지스트리, 부팅 생성 공유 상태
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           설정 마법사, SSDT, USB, EDID, 부팅 생성, 테마
│  ├─ tools/           이미지 관리, 파티션 마운트, 부팅 관리
│  ├─ manual/          EFI 구성 항목과 고급 편집기
│  ├─ hardware/        하드웨어 정보와 호환성 화면
│  └─ shared/          공통 UI 컴포넌트
├─ utils/
│  ├─ config/          구성 모델, 규칙 엔진, 내보내기 파이프라인
│  ├─ hardware/        하드웨어 수집, SSDT 생성과 편집
│  ├─ image/           이미지 인덱스, 다운로드, USB 열거와 쓰기
│  ├─ storage/         ESP 열거/마운트와 EFI 배포
│  ├─ theme/           OpenCore 테마 설치와 제작
│  └─ update/          OpenCore/Kext/OCLP와 런타임 리소스
assets/
├─ acpi/               내장 프리셋 SSDT
├─ kexts/              Kext 압축 패키지
├─ OpenCore/           부팅 기본 파일
├─ branding/           브랜드 로고(SVG/PNG)
└─ data/               플랫폼 템플릿, 호환성 데이터, FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## 문서 사이트

이 문서 사이트는 VitePress를 사용하며 [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC)에 별도로 있습니다.

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # 로컬 미리보기
npm run docs:build    # 정적 사이트 생성
```

`main`에 푸시하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다.
