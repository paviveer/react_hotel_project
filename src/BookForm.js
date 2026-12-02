
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookForm({ fi }) {

  const [guest, setGuest] = useState("");
  const [nights, setNights] = useState(1);

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!guest.trim()) {
      alert("Enter guest name");
      return;
    }

    if (nights < 1) {
      alert("Enter valid nights");
      return;
    }

    const booking = {
      id: Date.now(),
      roomName: fi.name,
      price: fi.price,
      guest: guest,
      nights: nights,
      total: fi.price * nights
    };

    const existing =
      JSON.parse(localStorage.getItem("bookings")) || [];

    existing.push(booking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existing)
    );

    alert("Room booked successfully!");

    navigate("/viewbooking");
  };

  return (
    <div>

      <h2>Book {fi.name}</h2>

      <form onSubmit={handleSubmit}>

        <label>Guest Name:</label><br />

        <input
          type="text"
          placeholder="Enter guest name"
          value={guest}
          onChange={(e) => setGuest(e.target.value)}
        />

        <br /><br />

        <label>Nights:</label><br />

        <input
          type="number"
          min="1"
          value={nights}
          onChange={(e) => setNights(Number(e.target.value))}
        />

        <br /><br />

        <h3>Total: ₹{fi.price * nights}</h3>

        <button type="submit">
          Confirm Booking
        </button>

      </form>

    </div>
  );
}

export default BookForm;
