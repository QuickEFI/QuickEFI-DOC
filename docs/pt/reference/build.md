# Compilar do código-fonte

O QuickEFI é escrito em Flutter, com foco na versão desktop. A CI fixa o Flutter **3.41.9** (stable); para desenvolvimento local, recomendamos usar a mesma versão.

## Requisitos de ambiente

| Item | Requisito |
| --- | --- |
| Flutter | 3.41.x (a CI usa 3.41.9) |
| Dart SDK | Fornecido com o Flutter; o `pubspec.yaml` exige `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 com “Desenvolvimento para desktop com C++” marcado |
| macOS | Xcode e CocoaPods |
| Linux | Dependências de compilação GTK/Clang da distribuição correspondente |

## Clonar e executar

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 运行
flutter run -d windows   # 或 macos / linux
```

## Build de release

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Localização dos artefatos:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows sem toolchain do Visual Studio

Se a carga de trabalho “Desenvolvimento para desktop com C++” do Visual Studio não estiver instalada, você pode usar o script do repositório (NMake + CMake portátil):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

Depois de executar `flutter clean`, é preciso rodar uma vez `flutter build windows --debug` para gerar `windows/flutter/ephemeral/generated_config.cmake` e só então compilar com o script.

## Validação

```bash
flutter analyze
flutter test
```

Antes de enviar alterações, garanta ao menos que o analyze e os testes correspondentes passam; se a mudança afetar o desktop do Windows, faça também um build Debug e inicie o aplicativo para conferir.

## Estrutura de diretórios

```text
lib/
├─ application/        应用壳、导航注册表、生成引导共享状态
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           设置向导、SSDT、USB、EDID、生成引导、主题
│  ├─ tools/           镜像管理、分区挂载、引导管理
│  ├─ manual/          EFI 配置项与高级编辑器
│  ├─ hardware/        硬件信息与兼容性界面
│  └─ shared/          统一 UI 组件
├─ utils/
│  ├─ config/          配置模型、规则引擎、导出管线
│  ├─ hardware/        硬件采集、SSDT 生成与编辑
│  ├─ image/           镜像索引、下载、USB 枚举与写入
│  ├─ storage/         ESP 枚举/挂载与 EFI 部署
│  ├─ theme/           OpenCore 主题安装与制作
│  └─ update/          OpenCore/Kext/OCLP 与运行时资源
assets/
├─ acpi/               内置预置 SSDT
├─ kexts/              Kext 压缩包
├─ OpenCore/           引导基础文件
├─ branding/           品牌 Logo（SVG/PNG）
└─ data/               平台模板、兼容性数据、FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## Site da documentação

Este site de documentação usa VitePress e fica em um repositório separado, [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # 本地预览
npm run docs:build    # 生成静态站点
```

Após o push para `main`, o GitHub Actions compila e publica no GitHub Pages.
