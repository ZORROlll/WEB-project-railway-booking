// src/services/BookingService.js
const STORAGE_KEY = "railway_bookings";

// Отримати всі бронювання (використовуємо для відображення на головній)
export const getBookings = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Зберегти нове бронювання
export const saveBooking = (booking) => {
  const bookings = getBookings();
  bookings.push({
    ...booking,
    id: Date.now(), // Додаємо унікальний ID для кожного бронювання
    date: booking.date || new Date().toISOString()
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

// Отримати заброньовані місця для конкретного потяга та вагона
export const getBookedSeats = (trainId, wagonId) => {
  const bookings = getBookings();
  return bookings
    .filter(b => b.trainId === trainId && b.wagonId === wagonId)
    .flatMap(b => b.selectedSeats);
};

// Перевірити, чи місце вже заброньоване
export const isSeatBooked = (trainId, wagonId, seatNumber) => {
  const bookedSeats = getBookedSeats(trainId, wagonId);
  return bookedSeats.includes(seatNumber);
};

// Очистити всі бронювання (якщо знадобиться для тестів)
export const clearAllBookings = () => {
  localStorage.removeItem(STORAGE_KEY);
};