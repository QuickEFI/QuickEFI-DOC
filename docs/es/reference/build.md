# Compilar desde el código fuente

QuickEFI está escrito en Flutter y el objetivo principal es la versión de escritorio. La CI fija Flutter **3.41.9** (stable); para el desarrollo local se recomienda usar la misma versión.

## Requisitos del entorno

| Elemento | Requisito |
| --- | --- |
| Flutter | 3.41.x (la CI usa 3.41.9) |
| SDK de Dart | Se incluye con Flutter; `pubspec.yaml` requiere `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022 con la carga de trabajo «Desarrollo de escritorio con C++» |
| macOS | Xcode y CocoaPods |
| Linux | Dependencias de compilación GTK/Clang de la distribución correspondiente |

## Clonar y ejecutar

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# 运行
flutter run -d windows   # 或 macos / linux
```

## Compilaciones de publicación

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

Ubicación de los artefactos:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows sin la cadena de herramientas de Visual Studio

Si no has instalado la carga de trabajo «Desarrollo de escritorio con C++» de Visual Studio, puedes usar el script del repositorio (NMake + CMake portátil):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

Después de ejecutar `flutter clean`, primero hay que ejecutar `flutter build windows --debug` una vez para generar `windows/flutter/ephemeral/generated_config.cmake` y después compilar con el script.

## Verificación

```bash
flutter analyze
flutter test
```

Antes de enviar cambios, asegúrate al menos de que analyze y las pruebas correspondientes pasan; si el cambio afecta al escritorio de Windows, completa también una compilación Debug y arráncala para comprobarla.

## Estructura de directorios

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

## Sitio de documentación

Este sitio de documentación usa VitePress y se guarda por separado en [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # 本地预览
npm run docs:build    # 生成静态站点
```

Tras enviar cambios a `main`, GitHub Actions compila y despliega el sitio en GitHub Pages.
