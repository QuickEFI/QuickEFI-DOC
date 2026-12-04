---
layout: home

hero:
  name: QuickEFI
  text: 간편한 해킨토시 부트 생성 도구
  tagline: 해킨토시 부트 파일을 빠르고 간단하게 만들고, 하드웨어에 맞게 설정하세요.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: 하드웨어 인식
    details: CPU, 메인보드, GPU, 사운드 카드, 네트워크 카드, Bluetooth, 디스크, 디스플레이를 읽어 macOS 호환성 힌트를 제공하며, 다른 머신의 하드웨어 리포트를 가져오는 기능도 지원합니다.
    link: /ko/guide/hardware
    linkText: 하드웨어 정보 보기
  - icon:
      src: /icons/sliders.svg
    title: 설정 마법사
    details: 플랫폼, 플랫폼 코드명, macOS 버전에 따라 모델과 드라이버를 추천합니다. 간단 모드로 충분하며, 고급 모드에서는 전체 필드를 편집할 수 있습니다.
    link: /ko/guide/wizard
    linkText: 설정 마법사 열기
  - icon:
      src: /icons/file-code.svg
    title: SSDT 사용자 정의
    details: 기본 패치는 플랫폼에 따라 자동으로 다시 계산되며, 본체 ACPI 테이블 추출, 프리셋 테이블과 로컬 AML 가져오기를 지원하고 최종 EFI에 통합합니다.
    link: /ko/guide/ssdt
    linkText: SSDT 알아보기
  - icon:
      src: /icons/usb.svg
    title: USB와 EDID
    details: 페이지 안에서 USB 포트를 선택해 UTBMap.kext를 생성하고, 인터페이스별로 디스플레이 EDID를 주입해 HDMI/DP 검은 화면을 해결합니다.
    link: /ko/guide/usb
    linkText: USB 사용자 정의
  - icon:
      src: /icons/display.svg
    title: 테마 관리
    details: 테마 마켓에서 sha256 검증을 거친 테마를 설치할 수 있으며, GoldenGate를 템플릿으로 자신만의 OpenCore 부팅 화면을 만들 수도 있습니다.
    link: /ko/guide/theme
    linkText: 테마 관리
  - icon:
      src: /icons/package.svg
    title: 실용 도구
    details: 이미지 다운로드와 굽기, OCLP 패치 소스, OpenCore/Kext 리소스 업데이트, ESP 마운트, EFI 백업과 UEFI 부팅 항목 관리.
    link: /ko/guide/images
    linkText: 도구 둘러보기
---

## 세 단계로 부트로더 만들기

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. 준비</strong>
    <span>BIOS 설정과 목표 macOS 버전을 확인하고, 해당 플랫폼의 설치 패키지를 다운로드합니다.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. 구성</strong>
    <span>하드웨어를 인식하고 마법사에 따라 플랫폼, 모델, 드라이버, SSDT, USB와 EDID를 선택합니다.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. 생성</strong>
    <span>먼저 디렉터리로 출력해 검증하고, 문제가 없음을 확인한 뒤 백업하고 ESP 파티션에 씁니다.</span>
  </a>
</div>

## QuickEFI의 방식

- **오프라인 우선**: 하드웨어 인식, 구성 생성, SSDT/EDID 처리가 모두 로컬에서 완료되며 하드웨어 정보를 업로드하지 않습니다.
- **과정을 검토할 수 있음**: 각 단계에서 EFI에 적용될 구성, 드라이버와 패치를 확인할 수 있고 생성 전에 전체 요약이 제공됩니다.
- **결과를 되돌릴 수 있음**: ESP에 쓰기 전에 `EFI-backup-타임스탬프`로 백업할 수 있으며, 기록에는 매번 생성된 구성 스냅샷이 남습니다.
- **업스트림을 따름**: RapidEFI의 구성 규칙과 OpenCore/Dortania 권장 흐름을 그대로 따르며, OpenCore와 Kext 리소스를 지속적으로 업데이트합니다.
- **오픈 소스 무료**: AGPL-3.0으로 배포되며 광고도, 기능 내 구매도 없습니다.

::: warning 먼저 백업하세요
QuickEFI는 모든 하드웨어에서 macOS가 한 번에 부팅된다고 보장하지 않습니다. 생성 결과는 검토 가능한 출발점일 뿐이므로, 복구 가능한 EFI와 설치 미디어를 보관하고 디스크에 쓰기 전에 중요한 데이터를 백업하세요.
:::
