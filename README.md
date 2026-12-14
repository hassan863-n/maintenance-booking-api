# Maintenance Booking API

واجهة برمجية خلفية (REST API) خفيفة لإدارة طلبات الصيانة وحجز المواعيد للمتدربين، مبنية بـ Node.js و Express، والبيانات تُخزَّن مؤقتاً في الذاكرة (In-Memory).

## طريقة التشغيل

```bash
npm install
npm start
```

الخادم يعمل على: `http://localhost:3000`

## هيكل المشروع

- `index.js` — طبقة التوجيه (إعدادات الخادم والمسارات)
- `data/bookings.js` — طبقة البيانات (المصفوفة ودوال العمليات)

## المسارات المتاحة

| الطريقة | المسار | الوصف | الاستجابة |
|---|---|---|---|
| GET | `/api/bookings` | عرض جميع الحجوزات | `200 OK` |
| POST | `/api/bookings` | إضافة حجز (`studentName`, `deviceType`) | `201 Created` أو `400 Bad Request` |
| DELETE | `/api/bookings/:id` | حذف حجز | `200 OK` أو `404 Not Found` |

### مثال

```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"studentName":"خالد","deviceType":"لابتوب"}'
```
