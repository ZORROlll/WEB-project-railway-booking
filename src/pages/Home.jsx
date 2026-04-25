import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { trains } from "../data/trains";
import { getBookings } from "../services/BookingService"; 
import TrainList from "../components/TrainList";
import styles from "./Home.module.css";

export default function Home() {
  const navigate = useNavigate();
  const { setSelectedTrain } = useBooking();
  const [searchTerm, setSearchTerm] = useState("");
  const [myBookings, setMyBookings] = useState([]); 

  useEffect(() => {
    setMyBookings(getBookings());
  }, []);

  const filteredTrains = trains.filter((train) => {
    const searchLower = searchTerm.toLowerCase();
    const matchNumber = train.number.toLowerCase().includes(searchLower);
    const matchFrom = train.route.from.toLowerCase().includes(searchLower);
    const matchTo = train.route.to.toLowerCase().includes(searchLower);
    return matchNumber || matchFrom || matchTo;
  });

  const handleSelectTrain = (train) => {
    setSelectedTrain(train);
    navigate(`/booking/${train.id}`);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Система продажу квитків</h1>
      
      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Шукати за номером потяга або містом (Київ, Львів...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <TrainList trains={filteredTrains} onSelectTrain={handleSelectTrain} />

      {myBookings.length > 0 && (
        <div className={styles.bookingsSection}>
          <h2 className={styles.bookingsTitle}>Мої заброньовані квитки</h2>
          <div className={styles.bookingsGrid}>
            {myBookings.map((booking) => (
              <div key={booking.id} className={styles.bookingCard}>
                <div className={styles.bookingHeader}>
                  <span className={styles.trainNum}>№{booking.trainNumber}</span>
                  <span className={styles.bookingDate}>
                    {new Date(booking.date).toLocaleDateString()}
                  </span>
                </div>
                <div className={styles.bookingDetails}>
                  <p><strong>Вагон:</strong> {booking.wagonName}</p>
                  <p><strong>Місця:</strong> {booking.selectedSeats.join(", ")}</p>
                  {/* Оновлений рядок нижче: перевіряє всі можливі варіанти імені */}
                  <p><strong>Пасажир:</strong> {
                    booking.passenger?.fullName || 
                    booking.passenger?.name || 
                    (typeof booking.passenger === 'string' ? booking.passenger : "Не вказано")
                  }</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}