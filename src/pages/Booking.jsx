// src/pages/Booking.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useBooking } from "../context/BookingContext";
import { trains } from "../data/trains";
import { getBookedSeats, saveBooking } from "../services/BookingService";
import WagonSelector from "../components/WagonSelector";
import SeatMap from "../components/SeatMap";
import BookingForm from "../components/BookingForm";
import styles from "../components/Booking.module.css";

export default function Booking() {
  const { trainId } = useParams();
  const navigate = useNavigate();
  const train = trains.find(t => t.id === parseInt(trainId));
  const {
    selectedWagon, setSelectedWagon,
    selectedSeats, setSelectedSeats,
    clearBooking
  } = useBooking();

  const [bookedSeats, setBookedSeats] = useState([]);

  useEffect(() => {
    if (selectedWagon) {
      const booked = getBookedSeats(parseInt(trainId), selectedWagon.id);
      setBookedSeats(booked);
    } else {
      setBookedSeats([]);
    }
  }, [selectedWagon, trainId]);

  if (!train) {
    return <div className={styles.error}>Потяг не знайдено</div>;
  }

  const handleSelectWagon = (wagon) => {
    setSelectedWagon(wagon);
    setSelectedSeats([]);
  };

  const handleToggleSeat = (seatNum) => {
    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNum));
    } else {
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleSubmitBooking = (formData) => {
    if (selectedSeats.length === 0) {
      toast.error("Оберіть хоча б одне місце!");
      return;
    }
    const booking = {
      trainId: train.id,
      trainNumber: train.number,
      wagonId: selectedWagon.id,
      wagonName: selectedWagon.name,
      selectedSeats: [...selectedSeats],
      passenger: formData,
      date: new Date().toISOString()
    };
    saveBooking(booking);
    toast.success(`Місця ${selectedSeats.join(", ")} успішно заброньовано!`);
    setTimeout(() => {
      clearBooking();
      navigate("/");
    }, 2000);
  };

  return (
    <div className={styles.container}>
      <ToastContainer position="top-right" theme="dark" />
      <h1 className={styles.title}>Бронювання квитків</h1>
      <div className={styles.trainInfo}>
        <p>Потяг №{train.number}</p>
        <p>{train.route.from} → {train.route.to}</p>
        <p>Відправлення: {new Date(train.departureDateTime).toLocaleString("uk-UA")}</p>
      </div>
      <WagonSelector
        wagons={train.wagons}
        selectedWagon={selectedWagon}
        onSelectWagon={handleSelectWagon}
      />
      {selectedWagon && (
        <>
          <SeatMap
            seatsCount={selectedWagon.seats}
            bookedSeats={bookedSeats}
            selectedSeats={selectedSeats}
            onToggleSeat={handleToggleSeat}
          />
          <BookingForm onSubmit={handleSubmitBooking} />
        </>
      )}
    </div>
  );
}