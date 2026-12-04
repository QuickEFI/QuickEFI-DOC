# بناء الشيفرة المصدرية

كُتب QuickEFI باستخدام Flutter، وإصدار سطح المكتب هو الهدف الأساسي. يثبّت CI الإصدار Flutter **3.41.9** (stable)، ويُستحسن استخدام الإصدار نفسه في التطوير المحلي.

## متطلبات البيئة

| العنصر | المتطلبات |
| --- | --- |
| Flutter | 3.41.x (يستخدم CI الإصدار 3.41.9) |
| Dart SDK | يُوفَّر مع Flutter، ويشترط `pubspec.yaml` الإصدار `>=3.2.3 <4.0.0` |
| Windows | Visual Studio 2022، مع تحديد «تطوير سطح المكتب بـ C++» |
| macOS | Xcode وCocoaPods |
| Linux | اعتماديات بناء GTK/Clang الخاصة بالتوزيعة |

## الاستنساخ والتشغيل

```bash
git clone https://github.com/QuickEFI/QuickEFI.git
cd QuickEFI
flutter pub get

# تشغيل
flutter run -d windows   # أو macos / linux
```

## بناء الإصدار

```bash
flutter build windows --release
flutter build macos --release
flutter build linux --release
```

مواقع المخرجات:

- Windows: `build/windows/x64/runner/Release/`
- macOS: `build/macos/Build/Products/Release/`
- Linux: `build/linux/x64/release/bundle/`

## Windows دون سلسلة أدوات Visual Studio

إذا لم تُثبَّت حزمة عمل «تطوير سطح المكتب بـ C++» في Visual Studio، فيمكن استخدام سكربت المستودع (NMake + CMake محمول):

```powershell
powershell -ExecutionPolicy Bypass -File tool\run_windows_debug.ps1 -BuildOnly
```

بعد تنفيذ `flutter clean` يجب أولاً تشغيل `flutter build windows --debug` لتوليد `windows/flutter/ephemeral/generated_config.cmake`، ثم البناء باستخدام السكربت.

## التحقق

```bash
flutter analyze
flutter test
```

قبل الإرسال يجب على الأقل نجاح analyze والاختبارات ذات الصلة؛ وإذا كان التعديل يمس سطح مكتب Windows فيجب أيضاً إتمام بناء Debug وتشغيله فعلياً للفحص.

## بنية المجلدات

```text
lib/
├─ application/        هيكل التطبيق، سجل التنقّل، الحالة المشتركة لتوليد الإقلاع
│  ├─ nav_registry.dart
│  └─ guide/guide_session.dart
├─ pages/
│  ├─ guide/           معالج الإعداد، SSDT، USB، EDID، توليد الإقلاع، السمات
│  ├─ tools/           إدارة الصور، تحميل الأقسام، إدارة الإقلاع
│  ├─ manual/          عناصر إعداد EFI والمحرّر المتقدّم
│  ├─ hardware/        واجهة معلومات العتاد والتوافق
│  └─ shared/          مكوّنات واجهة موحّدة
├─ utils/
│  ├─ config/          نموذج الإعداد، محرّك القواعد، مسار التصدير
│  ├─ hardware/        جمع العتاد، توليد SSDT وتحريره
│  ├─ image/           فهرس الصور، التنزيل، تعداد USB والكتابة
│  ├─ storage/         تعداد/تحميل ESP ونشر EFI
│  ├─ theme/           تثبيت سمات OpenCore وصنعها
│  └─ update/          OpenCore/Kext/OCLP وموارد التشغيل
assets/
├─ acpi/               SSDT المُعدّة مسبقاً المدمجة
├─ kexts/              حزم Kext المضغوطة
├─ OpenCore/           ملفات الإقلاع الأساسية
├─ branding/           شعار العلامة (SVG/PNG)
└─ data/               قوالب المنصات، بيانات التوافق، FAQ
tool/
├─ run_windows_debug.ps1
└─ generate_branding.py
```

## موقع التوثيق

يُستخدم VitePress لموقع التوثيق هذا، وهو مستودع منفصل في [QuickEFI/QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC):

```bash
git clone https://github.com/QuickEFI/QuickEFI-DOC.git
cd QuickEFI-DOC
npm install
npm run docs:dev      # معاينة محلية
npm run docs:build    # توليد موقع ثابت
```

بعد الدفع إلى `main` يبني GitHub Actions الموقع وينشره على GitHub Pages.
