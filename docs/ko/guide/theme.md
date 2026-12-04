# 테마 관리

테마 관리는 OpenCore 부팅 화면의 모양을 제어합니다. QuickEFI는 다운로드한 테마 선택, 테마 마켓에서 설치, GoldenGate를 템플릿으로 한 테마 제작을 지원합니다.

## 세 개의 TAB

### 테마 선택

- 다운로드한 테마와 내장 GoldenGate를 관리합니다.
- 적용하면 테마 이름이 `config.plist`의 `PickerVariant`에 기록됩니다.
- EFI를 내보낼 때 테마의 `Resources`가 `EFI/OC/Resources`에 겹쳐집니다.

### 테마 마켓

환경 설정 → 「리소스 소스」의 테마 목록 URL에서 인덱스를 가져옵니다.

1. 테마 목록을 둘러보고 미리보기 이미지, 작성자, 버전과 태그를 확인합니다.
2. 테마 패키지를 다운로드하고 인덱스의 `sha256`으로 검증합니다.
3. 다운로드에 실패하면 `mirrors`의 미러 주소로 대체합니다.
4. 설치 후 「테마 선택」에서 적용할 수 있습니다.

테마 인덱스 형식은 [리소스 소스와 인덱스 형식](../reference/index-format.md#테마-인덱스)을 참고하세요.

### 테마 제작

GoldenGate를 템플릿으로 아이콘, 오디오와 글꼴 슬롯을 하나씩 교체합니다.

- 아이콘은 `Resources/Image/<Vendor>/<Name>/`에 있으며 `.icns`와 `.png`를 지원합니다.
- 선택적으로 `Resources/Font`, `Resources/Audio`, `Resources/Label`을 교체할 수 있습니다.
- 완료 후 zip으로 내보내 직접 배포하거나 테마 인덱스에 제출할 수 있습니다.

## 테마 패키지 구조

테마 zip의 압축을 풀면 최소한 다음이 포함되어야 합니다.

```text
Resources/
└── Image/
    └── <Vendor>/
        └── <Name>/
            ├── *.icns
            └── *.png
```

선택 디렉터리:

```text
Resources/
├── Font/
├── Audio/
└── Label/
```

`PickerVariant`의 값은 `Vendor\Name`이며 디렉터리 구조와 일치해야 합니다.

## 적용과 내보내기

테마를 적용하면 다음과 같습니다.

- `config.plist`의 `PickerVariant`가 해당 값으로 설정됩니다.
- EFI를 내보낼 때 테마 리소스가 `EFI/OC/Resources`로 복사됩니다.
- OpenCanopy가 활성화되어 있으면 부팅 화면이 새 테마를 사용합니다.

::: tip 원본 테마를 먼저 백업하세요
`EFI/OC/Resources`를 덮어쓰기 전에 원본 디렉터리를 보관하는 것이 좋습니다. 아이콘이 누락되거나 부팅 화면이 이상해질 때 바로 되돌릴 수 있습니다.
:::

## 자주 묻는 질문

::: details 테마가 적용되지 않음
`PickerVariant`가 테마 디렉터리 이름과 일치하는지 확인하고, OpenCanopy 드라이버와 `Misc/Boot/PickerMode` 구성을 점검하세요. 일부 테마는 `Resources/Font`의 글꼴 파일에도 의존합니다.
:::

::: details 아이콘 누락
테마 패키지가 일부 아이콘만 제공했을 수 있습니다. 아이콘이 없으면 OpenCore가 기본 아이콘으로 대체합니다. 완전한 테마 패키지를 다시 설치하거나 `Resources/Image` 아래 파일을 보충하세요.
:::

::: details 다운로드 검증 실패
인덱스의 `sha256`과 파일이 일치하지 않으며, 미러가 동기화되지 않았을 수 있습니다. 다른 `mirrors` 주소로 다시 시도하거나 인덱스 관리자에게 검증 값 갱신을 요청하세요.
:::
