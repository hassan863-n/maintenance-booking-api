// طبقة البيانات: مصفوفة الحجوزات + دوال العمليات (In-Memory)
const bookings = [
  { id: 1, studentName: "أحمد", deviceType: "لابتوب" },
  { id: 2, studentName: "سارة", deviceType: "طابعة" },
];

let nextId = 3;

function getAllBookings() {
  return bookings;
}

function addBooking(studentName, deviceType) {
  const booking = { id: nextId++, studentName, deviceType };
  bookings.push(booking);
  return booking;
}

function deleteBooking(id) {
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) return false;
  bookings.splice(index, 1);
  return true;
}

module.exports = { getAllBookings, addBooking, deleteBooking };
