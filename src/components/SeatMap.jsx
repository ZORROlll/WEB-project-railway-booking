// src/components/SeatMap.jsx
import styles from "./SeatMap.module.css";

export default function SeatMap({ seatsCount, bookedSeats, selectedSeats, onToggleSeat }) {
  const seats = Array.from({ length: seatsCount }, (_, i) => i + 1);

  const getSeatStatus = (seatNum) => {
    if (selectedSeats.includes(seatNum)) return "selected";
    if (bookedSeats.includes(seatNum)) return "booked";
    return "free";
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Схема вагона</h3>
      <div className={styles.legend}>
        <span className={styles.legendFree}>Вільні</span>
        <span className={styles.legendSelected}>Обрані</span>
        <span className={styles.legendBooked}>Заброньовані</span>
      </div>
      <div className={styles.seatGrid}>
        {seats.map((seat) => {
          const status = getSeatStatus(seat);
          return (
            <button
              key={seat}
              className={`${styles.seat} ${styles[status]}`}
              onClick={() => onToggleSeat(seat)}
              disabled={status === "booked"}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </div>
  );
}