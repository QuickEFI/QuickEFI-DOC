---
layout: home

hero:
  name: QuickEFI
  text: طريقة أبسط لإنشاء إقلاع هاكينتوش
  tagline: أنشئ ملفات إقلاع هاكينتوش في دقائق وخصّصها لعتادك.
  image:
    src: /logo.svg
    alt: QuickEFI
features:
  - icon:
      src: /icons/cpu.svg
    title: التعرّف على العتاد
    details: يقرأ CPU واللوحة الأم وبطاقة الرسوميات وبطاقة الصوت وبطاقة الشبكة والبلوتوث والأقراص والشاشة، ويعرض ملاحظات التوافق مع macOS، ويدعم أيضاً استيراد تقرير عتاد جهاز آخر.
    link: /ar/guide/hardware
    linkText: عرض معلومات العتاد
  - icon:
      src: /icons/sliders.svg
    title: معالج الإعداد
    details: يوصي بالطراز وبرامج التشغيل وفق المنصة والاسم الرمزي للمنصة وإصدار macOS؛ الوضع المبسّط كافٍ، والوضع المتقدّم يتيح تحرير جميع الحقول.
    link: /ar/guide/wizard
    linkText: فتح معالج الإعداد
  - icon:
      src: /icons/file-code.svg
    title: تخصيص SSDT
    details: تُحسب التصحيحات الأساسية تلقائياً مع كل منصة، مع دعم استخراج جداول ACPI من الجهاز واستيراد الجداول المُعدّة مسبقاً وملفات AML المحلية، ثم دمجها جميعاً في EFI النهائي.
    link: /ar/guide/ssdt
    linkText: التعرّف على SSDT
  - icon:
      src: /icons/usb.svg
    title: USB و EDID
    details: حدّد منافذ USB داخل الصفحة وولّد UTBMap.kext؛ واحقن EDID الشاشة حسب المنفذ لإصلاح الشاشة السوداء عبر HDMI/DP.
    link: /ar/guide/usb
    linkText: تخصيص USB
  - icon:
      src: /icons/display.svg
    title: إدارة السمات
    details: ثبّت السمات المتحقَّق منها عبر sha256 من سوق السمات، أو اصنع واجهة إقلاع OpenCore خاصة بك باستخدام GoldenGate كقالب.
    link: /ar/guide/theme
    linkText: إدارة السمات
  - icon:
      src: /icons/package.svg
    title: أدوات مساعدة
    details: تنزيل الصور وكتابتها على الوسائط، ومصدر رقع OCLP، وتحديث موارد OpenCore/Kext، وتحميل ESP، والنسخ الاحتياطي لـ EFI، وإدارة مدخلات إقلاع UEFI.
    link: /ar/guide/images
    linkText: تصفّح الأدوات
---

## ثلاث خطوات لإنشاء محمّل الإقلاع

<div class="home-steps">
  <a class="home-step" href="./guide/quick-start">
    <strong>1. التحضير</strong>
    <span>تأكّد من إعدادات BIOS وإصدار macOS المستهدف، ونزّل حزمة التثبيت المناسبة للمنصة.</span>
  </a>
  <a class="home-step" href="./guide/workflow">
    <strong>2. الإعداد</strong>
    <span>تعرّف على العتاد، ثم اختر المنصة والطراز وبرامج التشغيل وSSDT وUSB وEDID عبر المعالج.</span>
  </a>
  <a class="home-step" href="./guide/generate">
    <strong>3. التوليد</strong>
    <span>أخرِج الناتج إلى مجلد للتحقق أولاً، وبعد التأكد من صحته انسخه احتياطياً واكتبه إلى قسم ESP.</span>
  </a>
</div>

## كيف يعمل QuickEFI

- **العمل دون اتصال أولاً**: التعرّف على العتاد وتوليد الإعداد ومعالجة SSDT/EDID تُنفَّذ كلها على الجهاز المحلي، دون رفع معلومات العتاد.
- **عملية قابلة للفحص**: في كل خطوة تستطيع رؤية الإعداد وبرامج التشغيل والتصحيحات التي ستُكتب، مع ملخّص كامل قبل التوليد.
- **نتيجة قابلة للتراجع**: قبل الكتابة إلى ESP يمكن أخذ نسخة احتياطية إلى `EFI-backup-<الطابع الزمني>`، ويحتفظ السجل بلقطة إعداد لكل عملية توليد.
- **مواكبة المنبع**: يتبع قواعد إعداد RapidEFI ومسار OpenCore/Dortania الموصى به، ويحدّث موارد OpenCore وKext باستمرار.
- **مفتوح المصدر ومجاني**: يُصدر بموجب AGPL-3.0، بلا إعلانات ولا مشتريات داخلية للميزات.

::: warning الرجاء أخذ نسخة احتياطية أولاً
لا يمكن لـ QuickEFI ضمان إقلاع macOS على جميع الأجهزة من المحاولة الأولى. الناتج مجرد نقطة بداية قابلة للفحص، لذا احتفظ بـ EFI ووسيط تثبيت قابلين للاستعادة، وانسخ بياناتك المهمة احتياطياً قبل الكتابة إلى القرص.
:::
