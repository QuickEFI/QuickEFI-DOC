# OCLP 패치

OpenCore Legacy Patcher(OCLP)는 구형 모델이나 지원되지 않는 새 하드웨어가 최신 macOS에서 기능을 되찾도록 하는 데 사용합니다. QuickEFI는 OCLP 관련 리소스와 구성을 준비하며, 패치 자체는 macOS에서 OCLP를 실행해 완료해야 합니다.

## 페이지에서 할 수 있는 일

- OCLP 각 브랜치와 해당 KDK 버전을 나열합니다.
- 사용자 지정 OCLP 인덱스를 구성합니다.
- GitHub 가속 프리픽스를 구성합니다.
- 버전 설명과 다운로드 진입점을 확인합니다.

## OCLP가 필요한 경우

- 구형 Intel iGPU가 새 시스템에서 하드웨어 가속을 잃은 경우
- 일부 Broadcom/Intel 무선 네트워크 카드에 루트 패치가 필요한 경우
- 구형 모델에서 모델 검사를 건너뛰거나 GPU 드라이버를 복구해야 하는 경우
- OCLP의 KDK 방식을 사용해 Metal 관련 기능을 처리하는 경우

설정 마법사에서 OCLP가 필요한 WiFi 방식을 선택하면 관련 드라이버, SIP, AMFI, 부팅 파라미터와 커널 차단 항목이 함께 연동됩니다. 이 구성은 패치를 준비할 뿐이며 OCLP 자체를 대신하지 않습니다.

## 권장 흐름

1. QuickEFI에서 플랫폼과 WiFi/GPU 관련 구성을 완료하고 EFI를 생성합니다.
2. macOS를 설치하고 시스템이 부팅되는지 확인합니다.
3. macOS에서 해당 버전의 OCLP를 다운로드해 실행합니다.
4. OCLP 안내에 따라 루트 패치를 설치합니다.
5. 재부팅 후 GPU 가속, WiFi, Bluetooth 등의 기능을 검증합니다.

::: warning 먼저 부팅이 된 뒤에 패치하세요
부팅 가능한 EFI가 없는 상태에서 OCLP 패치를 먼저 적용하지 마세요. 패치는 시스템 볼륨을 수정하므로 문제가 생기면 되돌리거나 다시 설치할 수 있어야 합니다.
:::

## 사용자 지정 인덱스

환경 설정 → 「리소스 소스」에서 OCLP 인덱스 URL을 구성할 수 있으며 형식은 JSON(`schema = 1`)입니다.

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

## 관련 링크

- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher)
- [OCLP 문서](https://dortania.github.io/OpenCore-Legacy-Patcher/)
