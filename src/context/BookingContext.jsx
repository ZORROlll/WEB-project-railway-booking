// src/context/BookingContext.jsx
import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedWagon, setSelectedWagon] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingData, setBookingData] = useState({ name: "", phone: "", email: "" });

  const clearBooking = () => {
    setSelectedTrain(null);
    setSelectedWagon(null);
    setSelectedSeats([]);
    setBookingData({ name: "", phone: "", email: "" });
  };

  return (
    <BookingContext.Provider value={{
      selectedTrain, setSelectedTrain,
      selectedWagon, setSelectedWagon,
      selectedSeats, setSelectedSeats,
      bookingData, setBookingData,
      clearBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};