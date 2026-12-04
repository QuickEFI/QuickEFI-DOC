# عن QuickEFI

QuickEFI أداة مجانية تعمل دون اتصال لإعداد إقلاع OpenCore، وهدفها تمكين المستخدم العادي من إتمام المسار الكامل من التعرّف على العتاد إلى توليد EFI.

إنها fork من [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool)، تتبع قواعد إعدادها ومسار OpenCore/Dortania الموصى به، وأُعيد تنظيم وظائفها في ثلاثة أقسام:

- **معلومات العتاد**: CPU، اللوحة الأم، بطاقة الرسوميات، بطاقة الصوت، بطاقة الشبكة، WiFi، البلوتوث، الأقراص، متحكّم USB والشاشة؛
- **توليد الإقلاع**: معالج الإعداد، تخصيص SSDT، تخصيص USB، تخصيص EDID، توليد الإقلاع، إدارة السمات، السجل؛
- **أدوات مساعدة**: إدارة الصور، رقع OCLP، تحديث الموارد، تحميل الأقسام، إدارة الإقلاع، الأسئلة الشائعة.

## روابط المشروع

- [المستودع الرئيسي لـ QuickEFI](https://github.com/QuickEFI/QuickEFI)
- [أحدث إصدار](https://github.com/QuickEFI/QuickEFI/releases/latest)
- [الإبلاغ عن مشكلة](https://github.com/QuickEFI/QuickEFI/issues)
- [مستودع التوثيق](https://github.com/QuickEFI/QuickEFI-DOC)

## الأصل والترخيص

تعود قواعد إعداد QuickEFI وإصداراتها السابقة إلى [JeoJay127/RapidEFI-Tool](https://github.com/JeoJay127/RapidEFI-Tool)، وحقوق المشروع الأصلي محفوظة © 2024 JeoJay.

يُصدر هذا المشروع بموجب [رخصة GNU Affero العامة، الإصدار 3 (AGPL-3.0)](https://github.com/QuickEFI/QuickEFI-DOC/blob/main/LICENSE):

- يمكنك الاستخدام والتعديل وإعادة التوزيع بحرية؛
- يجب الحفاظ على إشعارات حقوق النشر والترخيص الأصلية؛
- يجب توفير الشيفرة المصدرية للإصدارات المعدّلة بموجب الرخصة نفسها.

إذا أردت استخدام الإصدار الأصلي فقط، فزر [RapidEFI](https://github.com/JeoJay127/RapidEFI-Tool).

## مشاريع ذات صلة

- [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg): مواصفات الإقلاع والإعداد
- [Dortania OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/): دليل التثبيت واستكشاف الأخطاء
- [USBToolBox](https://github.com/USBToolBox/tool): تعيين منافذ USB وUTBMap
- [WhateverGreen](https://github.com/acidanthera/WhateverGreen): منافذ iGPU وحقن EDID
- [OpenCore-Legacy-Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher): رقع الطُرز القديمة

## موقع التوثيق

يُبنى هذا الموقع باستخدام [VitePress](https://vitepress.dev/)، والشيفرة المصدرية موجودة في [QuickEFI-DOC](https://github.com/QuickEFI/QuickEFI-DOC)، ويُنشر تلقائياً عبر GitHub Actions بعد الدفع إلى `main`.

إذا وجدت خطأً في التوثيق أو أردت إضافة حالة، يسعدنا استقبال Issue أو Pull Request في مستودع التوثيق.

::: warning إخلاء المسؤولية
ينطوي تركيب Hackintosh (هاكينتوش) على مخاطر قد تؤدي إلى فقدان البيانات أو تعذّر إقلاع النظام. انسخ بياناتك احتياطياً وتحمل المخاطر بنفسك. لا يضمن QuickEFI إقلاع macOS على أي مجموعة عتاد.
:::
