---
title: 변경 로그
description: QuickEFI와 업스트림 RapidEFI의 과거 버전 업데이트 기록입니다.
---

# 변경 로그

> 이 페이지는 업스트림 RapidEFI의 기록 원문을 그대로 유지합니다. QuickEFI가 fork된 이후의 변경 사항은 [GitHub Releases](https://github.com/QuickEFI/QuickEFI/releases)를 기준으로 합니다.


## RapidEFI-Pro-v5.0.0 (OpenCore-v1.0.7 기반) -- 2026-6-29

### 새로운 기능

1. 3세대 이하 구형 플랫폼 지원과 EFI 자동 구성 기능을 추가했습니다.

2. 다른 머신의 하드웨어 자료 가져오기 기능을 추가했습니다. 하드웨어 리포트와 ACPI 테이블 디렉터리를 드래그하거나 선택할 수 있으며, 다른 컴퓨터에서 대상 머신의 자료를 가져와 EFI를 자동 생성할 수 있습니다.

3. 구성 항목 분류 표시를 추가했습니다. 부팅 파라미터, 선택 가능한 Kexts, 선택 가능한 설정을 용도별로 분류하고 해당 파라미터와 기능 설명을 보충해 빠르게 찾고 선택할 수 있습니다.

4. EFI 자동 구성 개인 설정을 추가했습니다. 출력 전에 대상 macOS 버전, SMBIOS, 사운드 카드 레이아웃 ID, Above 4G Decoding, CPU 유형, 플랫폼 유형과 SSDT 방식을 조정할 수 있습니다. CPU 유형, 플랫폼 유형과 플랫폼 정보는 기본적으로 하드웨어 인식 결과에 따라 자동으로 일치하며, 인식 편차나 특수 하드웨어의 경우 수동으로 조정할 수 있어 자동화 효율과 개인 설정 요구를 함께 충족합니다.

5. 완전한 SSDT 자동 사용자 정의 기능을 추가했습니다. SSDT 도구 체인을 내장해 ACPI 테이블에 따라 플랫폼 패치를 선택하고 사용자 정의 SSDT를 생성하며 EFI에 자동으로 병합해 넣습니다.

6. 호환되지 않는 PCI 장치 자동 처리 기능을 추가했습니다. 장치 차단 SSDT를 생성할 수 있고, 위장이 필요한 GPU에는 해당 SSDT 위장 패치를 생성합니다.

7. Intel iGPU 인터페이스 사용자 정의를 추가했습니다. Framebuffer 구성에 따라 con 인터페이스, 인덱스 번호, Bus ID와 인터페이스 유형을 설정할 수 있으며 자주 쓰는 참고 구성을 제공합니다.

8. SMBIOS 설정과 상세 설명을 추가했습니다. 각 모델이 지원하는 macOS 범위, 적용 가능한 GPU 구성과 특별한 주의 사항을 확인할 수 있습니다.

9. Booter Quirks 선택 구성을 추가했습니다. 여러 가지 EB 멈춤 해결 구성을 제공하며 각 Booter Quirks를 수동으로 조정할 수도 있습니다.

10. Microsoft Surface 시리즈 드라이버와 SSDT, HP ACPI Patch, HEDT 서버 플랫폼용 SSDT-APIC 권장 패치를 추가했습니다.

11. 하이브리드 아키텍처 CPU용 `ctrsmt=full` P코어/E코어 스케줄링 파라미터를 추가했습니다.

12. 독립적인 「SSDT 사용자 정의」 도구와 가이드 진입점을 추가해 플랫폼 패치, 사운드 카드 패치, GPU 위장, 장치 차단과 밝기 패치 등의 분류 설명과 조작 참고를 제공합니다.

### 기능 개선

1. macOS 버전과 SMBIOS 모델 연동을 개선해 대상 macOS에 따라 호환 모델을 자동으로 필터링하고 추천합니다. SMBIOS를 전환할 때 지원되는 시스템 버전으로 자동 조정되기도 합니다.

2. 하드웨어 정보 자동 구성 범위를 개선해 CPU, 브랜드, 메인보드, iGPU, 내장 네트워크 카드, 스토리지 컨트롤러와 Bluetooth 장치의 자동 구성을 보충했습니다.

3. 하드웨어 호환성 분석과 표시를 개선해 GPU, 다중 GPU, 네트워크 카드, WiFi, Bluetooth, 디스크, NVMe와 스토리지 컨트롤러의 호환성 힌트를 보완했습니다.

4. AMD 플랫폼 인식과 구성 규칙을 개선해 메인보드 칩셋, NVMe, iGPU와 AMD Legacy 플랫폼의 호환성 처리를 보충했습니다.

5. SSDT 사용자 정의 흐름을 개선해 Windows, macOS, Linux 플랫폼에서 ACPI 테이블 읽기를 지원하고, 플랫폼 패치 추천, 일괄 처리와 사용자 정의 가이드를 추가했습니다.

6. 무선 네트워크 카드와 OCLP 연동을 개선해 Intel, Broadcom, Atheros WiFi에 패치가 필요할 때 관련 드라이버, SIP, AMFI, 부팅 파라미터와 커널 차단 항목을 자동으로 처리하며, Qualcomm WiFi를 선택하면 해당 Bluetooth 드라이버를 자동으로 맞춥니다.

7. Kext 드라이버 의존성 연동을 개선해 드라이버 조합을 선택할 때 함께 활성화해야 하는 하위 드라이버와 관련 의존성을 자동으로 추가해 누락과 중복 선택을 줄였습니다.

8. Intel iGPU 고급 구성을 개선해 인터페이스 사용자 정의가 EDID 주입, HDMI 검은 화면과 인터페이스 수정 옵션과 계속 연동됩니다.

9. 사운드 카드와 ACPI 구성을 개선해 사운드 카드 레이아웃 ID 선택을 지원하고 HPET IRQ Patch 구성 진입점을 추가했습니다.

10. EFI 자동 구성 출력 흐름을 개선해 생성 진행률과 로그 표시를 추가했으며, 출력이 완료되면 EFI 디렉터리를 바로 열 수 있습니다.

11. 기록과 EFI 가공 흐름을 개선해 서로 다른 구성 간의 데이터 간섭을 줄여 계속 편집하고 다시 내보내기 쉽게 했습니다.

12. Intel 12세대 이상 플랫폼의 CPU 주파수 드라이버 연동을 개선해 MacPro7,1 모델을 선택하면 CPUFriend와 CPUFriendDataProvider 한 쌍의 드라이버를 자동으로 추천합니다.


## RapidEFI-v4.1.0 (OpenCore-v1.0.6 기반) -- 2025-10-19

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(AMD Ryzen iGPU 사용자는 직접 추가해야 하며, 매우 중요합니다!!!)
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요

- 2. OC 1.0.6 최신 개발 버전으로 업그레이드했습니다(도구의 기본 kexts도 함께 업데이트됨)

- 3. dGPU 구성 섹션을 추가해 일부 GPU에 필요한 부팅 파라미터와 선택 가능한 Kexts를 빠르게 찾을 수 있습니다

- 4. Bluetooth 구성 섹션을 추가하고 자주 쓰는 Bluetooth 유형(퀄컴 Bluetooth 포함)을 넣어 Bluetooth 드라이버를 별도로 구성할 수 있습니다

- 5. [기타 수정] -> [UEFI 구성]을 추가해 일부 플랫폼에서 OpenCore 부팅 UI가 표시되지 않는 문제를 수정했습니다

- 6. [기타 수정] -> [Kernel 구성] -> 전원 관리 비활성화 옵션을 추가해 일부 플랫폼에서 전원 관리로 인한 부팅 크래시 문제를 수정했습니다

- 7. [WiFi 드라이버] -> USB WiFi에 필요한 WiFi 드라이버를 추가했습니다

- 8. [Intel WiFi] 드라이버 분류를 조정하고 itlwm.kext를 선택할 수 있게 했습니다(주로 macOS Tahoe 26 대상)

- 9. [Broadcom WiFi] 드라이버 분류를 조정해 BCM4331, BCM43224 등 구형 Broadcom 무선 네트워크 카드를 지원합니다

- 10. [퀄컴 WiFi] 드라이버를 조정해 선택한 macOS 버전에 따라 해당 드라이버를 자동으로 추가하며, macOS Mojave 10.14 ~ macOS Sequoia 15를 지원합니다

- 11. apfs_aligned.efi 드라이버를 추가했습니다(Tahoe 26 버전을 선택하면 자동 추가). 주로 일부 플랫폼에서 macOS Tahoe 26 설치 후 자동으로 FileVault가 켜져 로그인 암호가 틀리는 문제를 수정합니다

- 12. 부팅 파라미터 섹션에 자주 쓰는 파라미터를 추가하고 UI를 조정했으며 파라미터와 도움말 설명을 함께 표시합니다

- 13. 선택 가능한 kexts 드라이버의 UI를 조정해 파라미터와 Kext 도움말 설명을 함께 표시합니다
    
- 14. iGPU 구성 섹션의 디스플레이 EDID를 개선해 현재 EDID를 자동으로 주입합니다

- 15. 특수 메인보드 섹션에 B150, B250 OEM 메인보드 옵션을 추가했습니다

- 16. 《macOS Tahoe 26》 간단 가이드를 추가했습니다

- 17. 기타 알려진 문제 개선 및 수정

## RapidEFI-v4.0.0 (OpenCore-v1.0.5 기반) -- 2025-7-19

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요

- 2. macOS Tahoe 26에 맞추어 OpenCore를 최신 1.0.5 정식 버전으로 업데이트하고 Kexts도 함께 업데이트했습니다
  
   - USBInjectAll-v1.0, macOS Tahoe 26 지원

   - USBToolBox 1.2.0, macOS Tahoe 26 지원

- 3. AppleALC 1.9.5 layout-id 조회 데이터베이스로 업데이트했습니다

- 4. 데스크톱 10세대 iGPU ID 계산 오류 문제를 수정했습니다

- 5. 하드웨어 정보 감지 도구(hdinfo-v0.5.exe)를 강화했습니다
     - Hackintosh 대부분의 사운드 카드 모델 감지, 일부 NVMe SSD 비호환 감지(비호환은 빨간색으로 표시), PCI 장치 ACPI 경로와 PCI 경로 획득, 디스플레이 EDID 획득을 지원합니다.
     - Hackintosh에서 흔히 필요한 기본 BIOS 설정 감지 및 권장 사항(Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI)을 제공하며, 따로 필요하면 직접 다운로드할 수 있습니다        
- 6. 기타 개선 및 수정


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />

## RapidEFI-v3.9.0 (OpenCore-v1.0.4 기반) -- 2025-3-30

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
- 2. 디스플레이 EDID 입력 UI를 추가해 텍스트 입력란에서 EDID 데이터를 직접 입력하거나 붙여 넣을 수 있습니다
- 3. 「도구와 가이드」 - 「OCLP-X 패치」 섹션을 추가하고 OCLP 전용 수정판 가이드(Intel WiFi 패치 지원)를 넣었습니다 
    - [OpenCore Legacy Patcher 수정판 by JeoJay](https://github.com/JeoJay127/OCLP-X/releases)를 클릭해 방문하고 수정판 OpenCore-Patcher.pkg를 다운로드하세요
    
- 4. 하드웨어 정보 감지 데이터베이스를 개선해 다양한 하드웨어 인식 능력과 장치 호환성 감지 정확도를 높이고, 유선 네트워크 카드 자동 매칭 Kext 안내 등을 보강했습니다
- 5. 하드웨어 정보 감지 도구(hdinfo-v0.4.exe)를 강화했습니다
     - Hackintosh 대부분의 사운드 카드 모델 감지, 일부 NVMe SSD 비호환 감지(비호환은 빨간색으로 표시), PCI 장치 ACPI 경로와 PCI 경로 획득, 디스플레이 EDID 획득을 지원합니다.
     -  Hackintosh에서 흔히 필요한 기본 BIOS 설정 감지 및 권장 사항(Secure Boot, CSM, Resizable BAR, Above 4G Decoding, AHCI)을 제공하며, 따로 필요하면 직접 다운로드할 수 있습니다        
- 6. 기타 개선 및 수정


<img width="899" alt="edid" src="https://github.com/user-attachments/assets/9e2cc47c-b841-4d34-b4b0-bd036e2b418c" />

<img width="941" alt="hardware-1" src="https://github.com/user-attachments/assets/e2b6f730-47c0-403e-8bbe-d98d5a15cf76" />


## RapidEFI-v3.8.0 (OpenCore-v1.0.4 기반) -- 2025-3-9

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
- 2. OpenCore-v1.0.4 Release 버전으로 업데이트했습니다. Kexts도 함께 업데이트되고 AppleALC layout 데이터베이스가 갱신되었습니다
- 3. 하드웨어 정보 감지 도구(hdinfo-v0.3.exe)를 강화했습니다
     - Hackintosh 대부분의 사운드 카드 모델 감지, 일부 NVMe SSD 비호환 감지(비호환은 빨간색으로 표시), PCI 장치 ACPI 경로와 PCI 경로 획득, 디스플레이 EDID 획득을 지원합니다.
     -  Hackintosh에서 흔히 필요한 기본 BIOS 설정 감지 및 권장 사항(Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI)을 제공하며, 따로 필요하면 직접 다운로드할 수 있습니다        
- 4. 기타 개선 및 수정

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />

## RapidEFI-v3.7.0 (OpenCore-v1.0.3 기반) -- 2025-3-2

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요

- 2. 하드웨어 정보 감지 도구(hdinfo-v0.2.exe)를 강화해 PCI 장치 ACPI 경로와 PCI 경로 획득, 디스플레이 EDID 획득을 지원합니다.
     Hackintosh에서 흔히 필요한 기본 BIOS 설정 감지 및 권장 사항(Secure Boot, CSM, Resizable BAR, Above 4G Decode, AHCI)을 제공하며, 따로 필요하면 직접 다운로드할 수 있습니다
- 3. Hackintosh 대부분의 사운드 카드 모델 감지, 일부 NVMe SSD 비호환 감지(비호환은 빨간색으로 표시)를 지원합니다          
- 4. Rapid 도구에 hdinfo-v0.2.exe 하드웨어 정보 감지 도구를 통합했습니다
- 5. 일부 kexts 업데이트 및 문제 수정
- 6. 기타 개선 및 수정

<img width="757" alt="hackinfo-1" src="https://github.com/user-attachments/assets/2220a11e-c51d-414d-8f95-8ccc70d2b4a4" />

<img width="796" alt="hackinfo-2" src="https://github.com/user-attachments/assets/ff6b7e68-216b-40ec-9071-7aaaa182790d" />


## RapidEFI-v3.6.0 (OpenCore-v1.0.3 기반) -- 2025-1-27

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
  
- 2. 사운드 카드 IRQ 충돌 수정 ACPI 패치를 추가했습니다(SSDT-HPET 세트와 패치가 필요 없습니다)

- 3. AMFIPass.kext와 부팅 파라미터 amfi=0x80의 연결을 해제해 AMFIPass.kext를 더 이상 기본으로 추가하지 않으며, [선택 Kext] 상세 설명을 확인할 수 있습니다

- 4. 부팅 파라미터 amfi=0x80과 ipc_control_port_options=0의 선택을 해제해도 적용되지 않던 문제를 수정했습니다

- 5. 6세대 데스크톱 HD530 iGPU를 HD620으로 위장할 때 platform id 입력 오류 문제를 수정했습니다

- 6. 하드웨어 감지 정보를 강화해 PCI 장치 ACPI 경로와 PCI 경로 획득, 디스플레이 EDID 획득을 지원합니다(현재는 별도의 하드웨어 정보 감지 도구로 분리되어 있으며 RapidEFI 도구에는 아직 통합되지 않았습니다)

- 7. 기타 개선 및 수정

## RapidEFI-v3.5.0 (OpenCore-v1.0.3 기반) -- 2024-12-15

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
  
- 2. [EFI 가공]에서 EFI를 다시 내보낼 때 CPU ID 위장이 사라지는 문제를 수정했습니다

- 3. Intel 15세대 Arrow Lake 플랫폼 Ultra 지원을 추가했습니다
   
  - SSDTTime으로 (RTCAWAC, EC, USBX, PLUG, SBUS)를 추출해 사용자 정의한 뒤, 도구가 생성한 EFI의 ACPI 디렉터리에 있는 모든 사전 제작 SSDT를 교체할 것을 강력히 권장합니다!!!

- 4. 기타 개선 및 수정


## RapidEFI-v3.4.0 (OpenCore-v1.0.3 기반) -- 2024-12-8

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
  
- 2. OpenCore를 최신 1.0.3 버전으로 업데이트하고 Kexts도 함께 업데이트했습니다

- 3. AppleALC 1.9.3 layout-id 조회 데이터베이스로 업데이트했습니다

- 4. 기타 개선 및 수정

## RapidEFI-v3.3.0 (OpenCore-v1.0.2 기반) -- 2024-11-18

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!
  
    - 관련 도움이 필요하면 [도움말](https://github.com/JeoJay127/RapidEFI-Tool/blob/main/帮助说明.md)을 참고하세요
  
- 2. Windows 버전에서 프로그램 종료 시 멈추거나 종료가 느린 문제를 수정했습니다

- 3. 일부 Kext 바이너리 누락 문제를 수정했습니다

 - 4. 기타 개선 및 수정

## RapidEFI-v3.2.0 (OpenCore-v1.0.2 기반) -- 2024-11-5

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!

- 2. AppleALC 1.9.2 layout-id 조회 데이터베이스로 업데이트했습니다(AMD Ryzen 전용 AppleALC 1.9.3, 사운드 카드 문제 수정)

- 3. Sequoia 15 시스템의 Intel WiFi 지원을 추가했습니다(선택 후 시스템에 진입해 OCLP Intel 전용판 2.1.x로 패치하고 재시작하면 됩니다)

- 4. 작성자의 NootRX 드라이버 업데이트 상황에 따라 이 드라이버 추가 로직을 개선해, 해당 드라이버를 선택할 때 WhateverGreen.kext를 더 이상 기본으로 추가하지 않습니다

- 5. MacPro7,1 모델을 선택할 때 Navi 코어의 드라이버가 필요 없는 AMD 카드라면 WhateverGreen.kext 드라이버를 제거해 검은 화면 문제를 줄일 수 있습니다

- 6. 테마 패키지 크기를 줄였습니다(테마 패키지를 포함한 EFI 압축 패키지가 약 6M로 축소)

 - 7. 기타 개선 및 수정


## RapidEFI-v3.1.0 (OpenCore-v1.0.1 기반) -- 2024-9-1

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!

- 2. AppleALC 1.9.1 layout-id 조회 데이터베이스로 업데이트했습니다

- 3. 알려진 문제 수정

   - BigSur 11 시스템에서 Broadcom 무선 네트워크 카드에 필요한 BrcmBluetoothInjector.kext 드라이버 구성 문제를 수정했습니다
   - Celeron 또는 Pentium 프로세서의 hfs 구성 문제를 수정했습니다
   - 기타 개선 및 수정

## RapidEFI-v3.0.0 (OpenCore-v1.0.1 기반, 현재 최신 버전) -- 2024-8-13

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었습니다(직접 추가해야 합니다)!!!

- 2. EFI 가공 - EFI 다시 편집 기능
   
   - 그래픽 기반의 간단한 선택 방식으로 EFI를 다시 편집합니다

- 3. 기록 - EFI를 생성할 때 기록도 함께 생성합니다

   - 기록을 바탕으로 다시 편집하고, 이름을 바꿔 메모하거나 내보낼 수 있습니다

- 4. UI 전면 개편
  
  - 다크 모드 지원

  - 앱 내 테마 색상 전환 지원

  - 앱 내 글꼴 전환 지원

- 5. 알려진 문제 수정

## RapidEFI-v2.3.0 (OpenCore-v1.0.0 기반) -- 2024-6-25

- 1. 중요 안내: 저작권 문제로 현재 NootedRed.kext, NootRX.kext 드라이버가 삭제되었으며 관련 기능도 모두 제거되었습니다

- 2. 최신 macOS Sequoia 15를 지원하도록 업데이트했습니다

- 3. Kext 드라이버 업데이트

   - Lilu.kext 1.6.8 버전, macOS Sequoia 15 지원(-lilubetaall 파라미터를 추가할 필요 없음)

   - Intel WiFi를 2.3 안정 버전으로 업데이트
   
   - AppleIGC 업데이트, macOS Sequoia 15 지원

- 4. AMD Vanilla 패치를 업데이트해 최신 macOS Sequoia 15를 지원합니다

- 5. 알려진 문제 수정


## RapidEFI-v2.2.0 (OpenCore-v1.0.0 기반) -- 2024-5-17

- 1. OpenCore를 1.0.0 정식 버전으로 업데이트했습니다

- 2. Intel WiFi 드라이버를 조정해 macOS 시스템 버전에 따라 드라이버를 선택해 추가합니다(더 이상 여러 WiFi 드라이버를 기본으로 넣지 않아 크기를 줄임)

- 3. 브랜드 부분에 Chrome을 추가했습니다(특히 ChromeBook은 주의가 필요하며 선택을 강력히 권장합니다)

- 4. AppleALC 최신 layout-id 표를 업데이트했습니다 (2024-05-10 v1.9.0)


## RapidEFI-v2.1.0 (OpenCore-v0.9.9 기반) -- 2024-5-5

- 1. EFI 폴더를 직접 출력하고 더 이상 기본으로 ZIP으로 압축하지 않습니다(EFI 출력 속도가 100% 이상 빨라져 보통 3초 정도면 출력되며, 특히 구형 컴퓨터에서 속도 향상이 두드러집니다)

- 2. AppleALC 최신 layout-id 표를 업데이트했습니다

- 3. 10세대 Ice Lake iGPU에 필요할 수 있는 framebuffer 부팅 파라미터를 추가했습니다

- 4. iGPU 고급 인터페이스를 추가했습니다

    - 주로 6 ~ 10세대 iGPU에 더 많은 필수 또는 선택 설정 파라미터를 제공합니다

    - 8 ~ 10세대 400 시리즈 이하 메인보드에 iGPU HDMI 인터페이스 검은 화면 방지 설정 파라미터를 제공합니다

    - 10세대 500 시리즈 메인보드에 추가 EDID 주입 설정 파라미터를 제공합니다(자신의 디스플레이 EDID를 주입해 HDMI 인터페이스 검은 화면 문제를 수정해야 함)

- 5. 알려진 문제 수정

     - 4세대 Pentium/Celeron CPU 위장 문제를 수정했습니다 

     - 10세대 Comet Lake 아키텍처 U62 CPU에 필요한 위장 ID를 추가했습니다 

     - [노트북 관련 드라이버]에서 같은 유형 드라이버가 중복되는 문제를 수정했습니다



## RapidEFI-v2.0.0 (OpenCore-v0.9.9 기반)  -- 2024-3-16

- 1. OpenCore 0.9.9 버전으로 업데이트했습니다

- 2. 하드웨어 정보 감지를 추가해 참고할 수 있습니다

- 3. Intel WiFi 드라이버를 최신 14.4로 업데이트하고 하위 버전 시스템과도 호환됩니다. 하위 버전 시스템 드라이버도 함께 추가되므로 Intel 드라이버를 넣으면 EFI 크기가 크게 늘어납니다! 

- 4. Broadcom WiFi 드라이버를 최신 14.4 지원으로 업데이트했습니다(14.x 시스템이라면 Broadcom WiFi는 OCLP로 패치해야 정상적으로 사용할 수 있습니다)

## RapidEFI-v1.3.0 (OpenCore-v0.9.8 기반)  -- 2024-2-6

- 1. OpenCore 0.9.8 버전 기반
