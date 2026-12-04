# QuickEFI 소개

QuickEFI는 무료 오프라인 OpenCore 부팅 구성 도구로, 일반 사용자도 하드웨어 인식부터 EFI 생성까지의 전체 과정을 완료할 수 있도록 하는 것을 목표로 합니다.

[RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool)에서 fork한 프로젝트로, 해당 프로젝트의 구성 규칙과 OpenCore/Dortania 권장 흐름을 그대로 따르며 기능을 세 개의 섹션으로 재구성했습니다.

- **하드웨어 정보**: CPU, 메인보드, GPU, 사운드 카드, 네트워크 카드, WiFi, Bluetooth, 디스크, USB 컨트롤러와 디스플레이.
- **부팅 생성**: 설정 마법사, SSDT 사용자 정의, USB 사용자 정의, EDID 사용자 정의, 부팅 생성, 테마 관리, 기록.
- **실용 도구**: 이미지 관리, OCLP 패치, 리소스 업데이트, 파티션 마운트, 부팅 관리, 자주 묻는 질문.

## 프로젝트 링크

- [QuickEFI 메인 저장소](https://github.com/QuickEFI/QuickEFI)
- [최신 릴리스](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [문제 신고](https://github.com/QuickEFI/QuickEFI/issues)
- [문서 저장소](https://github.com/QuickEFI/QuickEFI-DOC)

## 업스트림과 라이선스

QuickEFI의 구성 규칙과 과거 버전은 [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool)에서 가져왔으며, 원 프로젝트의 저작권은 © 2024 JeoJay에 있습니다.

이 프로젝트는 [GNU Affero 일반 공중 라이선스 제3판(AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE)으로 배포됩니다.

- 자유롭게 사용, 수정, 재배포할 수 있습니다.
- 원저작권과 라이선스 고지를 반드시 유지해야 합니다.
- 수정한 버전은 동일한 라이선스로 소스 코드를 제공해야 합니다.

업스트림 버전만 사용하려면 [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool)를 방문하세요.

## 관련 프로젝트

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): 부팅과 구성 규격
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): 설치와 문제 해결 가이드
- [USBToolBox](https://github.com/USBToolBox/tool): USB 포트 매핑과 UTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): iGPU 인터페이스와 EDID 주입
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): 구형 모델 패치

## 문서 사이트

이 사이트는 [VitePress](https://vitepress.dev/)로 구축되었으며, 소스는 [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC)에 있습니다. `main`에 푸시하면 GitHub Actions가 자동으로 배포합니다.

문서 오류를 발견했거나 사례를 보충하고 싶다면 문서 저장소에 Issue 또는 Pull Request를 제출해 주세요.

::: warning 면책 조항
Hackintosh 설치에는 데이터 손실이나 시스템 부팅 불가를 초래할 수 있는 위험이 있습니다. 데이터를 직접 백업하고 그에 따르는 위험을 감수하세요. QuickEFI는 어떤 하드웨어 조합에서도 macOS 부팅이 성공한다고 보장하지 않습니다.
:::
