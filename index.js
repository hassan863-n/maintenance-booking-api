// طبقة التوجيه: إعدادات الخادم ومسارات REST API
const express = require("express");
const bookingsData = require("./data/bookings");

const app = express();
const PORT = 3000;

app.use(express.json());

// عرض جميع الحجوزات
app.get("/api/bookings", (req, res) => {
  res.status(200).json(bookingsData.getAllBookings());
});

// إضافة حجز جديد
app.post("/api/bookings", (req, res) => {
  const { studentName, deviceType } = req.body || {};

  if (
    typeof studentName !== "string" || !studentName.trim() ||
    typeof deviceType !== "string" || !deviceType.trim()
  ) {
    return res.status(400).json({
      error: "الحقلان studentName و deviceType مطلوبان ولا يجوز أن يكونا فارغين.",
    });
  }

  const booking = bookingsData.addBooking(studentName.trim(), deviceType.trim());
  res.status(201).json(booking);
});

// إلغاء وحذف حجز
app.delete("/api/bookings/:id", (req, res) => {
  const id = Number(req.params.id);
  const deleted = bookingsData.deleteBooking(id);

  if (!deleted) {
    return res.status(404).json({ error: "الحجز غير موجود." });
  }
  res.status(200).json({ message: "تم حذف الحجز بنجاح.", id });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
