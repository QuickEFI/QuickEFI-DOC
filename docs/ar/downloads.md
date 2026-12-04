---
title: تنزيل QuickEFI
description: نزّل QuickEFI لأنظمة Windows وmacOS وLinux، مع متطلبات النظام وخطوات التثبيت.
---

# تنزيل QuickEFI

QuickEFI أداة مجانية تعمل دون اتصال لإعداد محمّل إقلاع OpenCore. تُبنى حزم سطح المكتب من المصدر عبر GitHub Actions ولا تتضمن صور تثبيت macOS.

## الإصدار المستقر

تُنشر الإصدارات الرسمية على GitHub Releases. اختر الأرشيف المناسب لمنصتك:

| المنصة | المعمارية | الملف | التنزيل |
| --- | --- | --- | --- |
| Windows | x64 | `QuickEFI-Windows-x64.zip` | [تنزيل](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Windows-x64.zip) |
| macOS | Universal (Intel / Apple Silicon) | `QuickEFI-macOS-universal.zip` | [تنزيل](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-macOS-universal.zip) |
| Linux | x64 | `QuickEFI-Linux-x64.tar.gz` | [تنزيل](https://github.com/QuickEFI/QuickEFI/releases/latest/download/QuickEFI-Linux-x64.tar.gz) |

> تشير الروابط المباشرة إلى أحدث إصدار مستقر. إذا أعادت 404، اختر البنية يدوياً من [Releases](https://github.com/QuickEFI/QuickEFI/releases).

## إصدارات بيتا

كل دفعة إلى فرع main تعيد بناء إصدار `beta`. يحتوي على أحدث التغييرات وقد يكون غير مستقر؛ عُد إلى الإصدار المستقر قبل الإبلاغ عن مشكلة.

[تنزيل إصدار بيتا](https://github.com/QuickEFI/QuickEFI/releases/tag/beta)

## متطلبات النظام

- **Windows**: Windows 10 1809 أو أحدث، أو Windows 11، بمعمارية x64.
- **macOS**: macOS 10.15 Catalina أو أحدث، مع معالجات Intel وApple Silicon.
- **Linux**: سطح مكتب x64 مع GTK 3 (مثبّت مسبقاً في معظم التوزيعات).
- تحتاج إلى مساحة قرص إضافية لإنشاء مجلدات EFI وتنزيل الصور والكتابة على أقراص USB.

::: info اختلافات المنصات
تعد Windows المنصة الأكثر اختباراً. يمكن في macOS وLinux إعداد الإقلاع وإنشاء EFI، لكن عمليات الأقسام وفحص منافذ USB لم تُختبر بالكامل على أجهزة حقيقية. استخدم Windows عند العمل على ESP أو الكتابة على USB أو فحص المنافذ المحلية.
:::

## التثبيت

### Windows

1. فك ضغط `QuickEFI-Windows-x64.zip`.
2. شغّل `quickefi.exe`. إذا ظهر تحذير SmartScreen عند أول تشغيل، اختر «مزيد من المعلومات ← تشغيل على أي حال».

### macOS

1. فك ضغط `QuickEFI-macOS-universal.zip` واسحب `QuickEFI.app` إلى مجلد «التطبيقات».
2. إذا منع Gatekeeper التشغيل الأول، انقر بزر الفأرة الأيمن على التطبيق واختر «فتح»، أو اسمح به من «إعدادات النظام ← الخصوصية والأمان».

### Linux

```bash
mkdir QuickEFI
tar -xzf QuickEFI-Linux-x64.tar.gz -C QuickEFI
cd QuickEFI
./quickefi
```

## بعد التنزيل

- يجب أن تطابق أسماء الملفات الجدول أعلاه، وألا يحتوي الأرشيف على ملفات تنفيذية إضافية.
- تعرض صفحة الإصدار الالتزام ورقم البناء، ويمكن مقارنتهما بالإصدار الظاهر في «حول» داخل التطبيق.
- إذا نزّلت من مرآة خارجية، فاعتبر ملف GitHub Releases هو المرجع.

## هل تحتاج أيضاً إلى صورة تثبيت macOS؟

ينشئ QuickEFI مجلدات EFI فقط ولا يوفر مثبّتات macOS. الروابط المباشرة وأدلة الكتابة وتحويل DMG/ISO/CDR متاحة في [الصور](https://efires.opkg.cn/downloads).

لبناء الكود أو مراجعته بنفسك، راجع [البناء من المصدر](/ar/reference/build).
