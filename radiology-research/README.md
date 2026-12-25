# أبحاث قسم العلوم الإشعاعية، جامعة نجران
Publications of the Department of Radiological Sciences, College of Applied Medical Sciences, Najran University.

موقع تفاعلي بالعربية والإنجليزية (أضف `?lang=en` للرابط). صفحات ثابتة تعمل على GitHub Pages دون خادم.

## قاعدة الاحتساب
يُحتسب البحث إذا كتب أحد مؤلفيه انتماءه إلى القسم في جامعة نجران في البحث نفسه. الأبحاث المسحوبة تظهر بعلامة ولا تدخل في الأعداد.

## التعديل
| الملف | الغرض |
|---|---|
| `data/members.json` | أسماء الباحثين: أضف الاسم العربي في `ar` والرتبة في `rank`، وتهجئات الاسم في `aliases` |
| `data/manual_publications.json` | أبحاث تضاف يدوياً: قائمة عناصر فيها `title, year, doi, venue, type, authors, department_authors` |
| `data/exclude.json` | أبحاث تُستبعد: `{"dois": ["10...."]}` |
| `data/config.json` | اسم القسم وقواعد مطابقة الانتماء ومجالات البحث |
| `data/publications.json` | ناتج آلي، لا يُعدّل يدوياً |

## التحديث
تلقائي في أول كل شهر عبر GitHub Actions، أو يدوياً: `python3 scripts/update_data.py`.

## استخدامه لقسم آخر (مثل الكيمياء)
انسخ المستودع، ثم عدّل `data/config.json` (الأسماء وأنماط `department` و`exclude` والاستعلامات والمجالات)، وأفرغ `members` في `data/members.json`، وعدّل النصوص الثابتة في أعلى `assets/app.js`، واحذف `data/publications.json`، ثم شغّل التحديث.

## المصادر
OpenAlex, PubMed, Europe PMC, Crossref. Journal quartiles: SCImago Journal Rank, via [sjrdata](https://github.com/ikashnitsky/sjrdata) (2010–2025).
