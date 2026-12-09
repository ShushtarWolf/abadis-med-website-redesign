# راهنمای بارگذاری محتوا — آکادمی آبادیس

این سند برای تیم منابع انسانی (نیلوفر) است. لطفاً فقط محتوای تأییدشده را قرار دهید و از متن‌های نمونه در production کپی نگیرید.

## ۱. پایگاه دانش (سمت‌های شغلی)

### فهرست سمت‌ها — `data/positions.json`

هر سمت یک آبجکت در آرایهٔ `positions`:

```json
{
  "id": "unique-slug-latin",
  "title": "عنوان فارسی سمت",
  "departmentId": "quality",
  "summary": "یک پاراگراف کوتاه برای کارت فهرست",
  "status": "published",
  "instructionFile": "content/knowledge/unique-slug-latin.md",
  "video": {
    "src": "assets/media/videos/my-training.mp4",
    "poster": "assets/media/posters/my-training.webp",
    "caption": "توضیح ویدیو"
  }
}
```

- `departmentId` باید در `data/departments.json` وجود داشته باشد.
- اگر ویدیو ندارید: `"src": ""` بگذارید و فقط `caption` را پر کنید.

### دستورالعمل مکتوب — `content/knowledge/<id>.md`

فقط Markdown ساده:

- `#` و `##` برای عنوان‌ها
- لیست `-` یا شماره‌دار `1.`
- **پررنگ** با `**...**`

نمونهٔ قالب: `content/knowledge/sample-qc-operator.md`

### ویدیو

فایل‌ها را self-hosted در `academy/assets/media/` قرار دهید (بدون لینک یوتیوب یا CDN خارجی).

## ۲. بانک تجربه

فایل `data/experiences.json`:

```json
{
  "categories": [
    {
      "id": "finance",
      "title": "مالی",
      "titleEn": "Finance",
      "items": [
        {
          "id": "lesson-slug",
          "title": "عنوان خلاصه درس",
          "summary": "چند جمله — بدون جزئیات محرمانه",
          "status": "published"
        }
      ]
    }
  ]
}
```

## ۳. استخدام

- فرم: فعلاً فقط UI — پس از backend، فیلدها در API ثبت می‌شوند.
- MBTI: سوالات در `data/mbti-questions.json` (با تأیید HR جایگزین شود).
- مصاحبه AI: هنوز فعال نیست (`hiring/interview.html`).

## دسترسی کاربران (پس از backend واقعی)

| نقش | دسترسی |
|-----|--------|
| `admin` | همه بخش‌ها + مدیریت کاربران |
| `employee` | پایگاه دانش برای `departmentIds` / `positionIds` + بانک تجربه |
| `applicant` | فقط مسیر استخدام |