# مصدر الموارد وصيغة الفهرس

يُجلب مصدر السمات ومصدر OCLP المخصص عبر عنوان في الإعدادات ← «مصدر الموارد»؛ أما فهرس الصور فله عنوان افتراضي مدمج (`efires.opkg.cn`) ويمكن تخصيصه أيضاً. الصيغة موحّدة وهي JSON، وقيمة `schema` حالياً `1`. ويمكن لكل بند اختبار الاتصال والصيغة مباشرة داخل التطبيق عبر «اختبار».

## قواعد عامة

- يجب أن يكون الفهرس كائن JSON بترميز UTF-8؛
- قيمة `schema` في المستوى الأعلى هي `1`؛
- تدعم عناوين التنزيل `https://`؛ ويمكن ضبط بادئة تسريع عند الحاجة إلى تسريع GitHub؛
- البنود التي تحمل `sha256` تُتحقّق بعد التنزيل، ولا تُثبَّت عند فشل التحقق؛
- عند السماح بعناوين تنزيل متعددة في حقل مصفوفة، يُتراجع بينها بالترتيب.

## فهرس السمات

```json
{
  "schema": 1,
  "updated": "2026-11-30T00:00:00Z",
  "themes": [
    {
      "id": "vendor.dark",
      "name": "Dark",
      "author": "vendor",
      "version": "1.0.0",
      "description": "深色引导主题",
      "preview": "https://example.com/dark.png",
      "download": "https://example.com/dark.zip",
      "mirrors": ["https://mirror.example.com/dark.zip"],
      "sha256": "<sha256>",
      "size": 1234567,
      "variant": "Vendor\\Dark",
      "tags": ["dark"]
    }
  ]
}
```

| الحقل | مطلوب | الوصف |
| --- | --- | --- |
| `id` | نعم | معرّف فريد |
| `name` | نعم | اسم العرض |
| `author` | لا | المؤلف |
| `version` | لا | رقم الإصدار |
| `description` | لا | وصف مختصر |
| `preview` | لا | عنوان صورة المعاينة |
| `download` | نعم | عنوان تنزيل ملف السمة zip |
| `mirrors` | لا | عناوين تنزيل بديلة |
| `sha256` | لا | قيمة التحقق من الملف |
| `size` | لا | حجم الملف (بالبايت) |
| `variant` | نعم | القيمة المكتوبة في `PickerVariant`، وتكون عادةً `Vendor\Name` |
| `tags` | لا | وسوم التصنيف |

بعد فك ضغط ملف السمة zip يجب أن يحتوي على `Resources/Image/<Vendor>/<Name>/*.icns` (ويُقبل `.png` أيضاً)، ويمكن أن يحتوي اختيارياً على `Resources/Font` و`Resources/Audio` و`Resources/Label`.

## فهرس الصور

تستخدم إدارة الصور بنية `releases`، وهي متوافقة مع موقع الموارد `https://efires.opkg.cn/data/releases.json`. وعند عدم إدخال عنوان مخصص يحاول العميل موقع الموارد ثم GitHub raw ثم الذاكرة المؤقتة المحلية، وأخيراً الفهرس المدمج.

```json
{
  "schema": 1,
  "updated": "2026-12-03T16:14:13.115Z",
  "releases": [
    {
      "id": "tahoe",
      "name": "macOS Tahoe",
      "major": "26",
      "accent": "#3a0ca3",
      "legacyRecovery": true,
      "online": {
        "boardId": "Mac-CFF7D910A743CAAF",
        "mlb": "00000000000000000",
        "osType": "latest"
      },
      "versions": [
        {
          "id": "26.7.3",
          "version": "26.7.3",
          "build": "25G342",
          "date": "2026-11-09",
          "latest": true,
          "offline": {
            "kind": "pkg",
            "url": "https://swcdn.apple.com/…/InstallAssistant.pkg",
            "size": 18388869343
          },
          "recovery": {
            "parts": [
              {
                "name": "macOS Tahoe 26.4 恢复版.part1.rar",
                "url": "https://shared.pika.net.cn/…/part1.rar",
                "size": 8588886016
              }
            ]
          },
          "note": "可选备注"
        }
      ]
    }
  ]
}
```

| الحقل | مطلوب | الوصف |
| --- | --- | --- |
| `releases[].id` | نعم | معرّف الإصدار الرئيسي |
| `releases[].name` | نعم | اسم العرض |
| `releases[].major` | نعم | رقم الإصدار الرئيسي كنص (`10.7`، `26`) لتجنّب مشكلات دقة الفاصلة العائمة |
| `releases[].accent` | لا | لون شارة الإصدار الرئيسي، `#RRGGBB` |
| `releases[].legacyRecovery` | لا | عند القيمة `true` يستخدم قرص التثبيت دون اتصال إقلاع Monterey Recovery (Sonoma وما بعده) |
| `releases[].online` | لا | معاملات macrecovery: `boardId` و`mlb` و`osType` (`default` / `latest`) |
| `releases[].versions[]` | نعم | قائمة الإصدارات الفرعية، و`latest: true` هو المحدد افتراضياً |
| `versions[].offline` | لا | `kind` (`pkg` / `dmg`) و`url` و`size` |
| `versions[].recovery` | لا | `parts[]`: `name` و`url` و`size` |
| `versions[].note` | لا | ملاحظة |

تستخدم جميع الروابط المباشرة `https://`؛ و`size` هو عدد البايتات، ويُستخدم للعرض والتحقق من التنزيل. ولم يعد فهرس `images[]` القديم يُقرأ من صفحة الصور.

## فهرس OCLP المخصص

```json
{
  "schema": 1,
  "tools": [
    {
      "name": "OpenCore-Legacy-Patcher",
      "version": "2.4.1",
      "download": "https://example.com/oclp.zip",
      "notes": "自建镜像"
    }
  ]
}
```

تُقبل أيضاً مصفوفتا `oclp` / `items`، والحقلان `url` / `downloadUrl`؛ وتُعرض البنود مع قائمة إصدارات GitHub.

## التحقق والتنقيح

1. أدخل العنوان في الإعدادات؛
2. اضغط «اختبار» للتأكد من صحة الاتصال وصيغة JSON؛
3. افحص أن `schema` يساوي `1` وأن الحقول المطلوبة مكتملة؛
4. يمكن محلياً فحص الصياغة بأي أداة تحقق من JSON؛
5. إذا لم تتطابق `sha256` بعد التنزيل، فابدأ بتغيير عنوان المرآة، ثم فكّر في تحديث الفهرس.

::: tip فهرس خاص بك
يكفي وضع ملف JSON على أي خادم HTTPS ثابت. ويمكن وضع ملف السمة zip وملفات الصور على النطاق نفسه؛ والتنزيل عبر النطاقات عادةً غير مقيّد، لكن يجب أن يسمح الخادم بالوصول المباشر.
:::
