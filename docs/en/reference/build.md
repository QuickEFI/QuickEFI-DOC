# Build from source

QuickEFI is written in Flutter and targets the desktop first. CI pins Flutter **3.41.9** (stable), and local development should use the same version.

## Requirements

| Item | Requirement |
| --- | --- |
| Flutter | 3.41.x (CI uses 3.41.9) |
| Dart SDK | Provided with Flutter; `pubspec.yaml` requires `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 with the "Desktop development with C++" workload |
| macOS | Xcode and CocoaPods |
| Linux | GTK/Clang build dependencies for your distribution |

## Clone and run

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 运行
flutter run -d windows   # 或 macos / linux
```

## Release builds

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Output locations:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows without a Visual Studio toolchain

If the Visual Studio "Desktop development with C++" workload is not installed, you can use the repository script (NMake + portable CMake):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

After running `flutter clean`, run `flutter build windows --debug` once to generate `windows/flutter/ephemeral/generated_config.cmake` before building with the script.

## Verification

```bash
flutter analyze
flutter test
```

Before committing, at least make sure analyze and the relevant tests pass; for changes that touch the Windows desktop, also complete a Debug build and launch it for a real check.

## Directory structure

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

## Documentation site

This documentation site uses VitePress and lives in a separate repository, [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # 本地预览
npm run docs:build    # 生成静态站点
```

After pushing to `main`, GitHub Actions builds and deploys the site to GitHub Pages.
