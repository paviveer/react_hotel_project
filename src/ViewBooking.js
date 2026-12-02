
import React, { useEffect, useState } from "react";

function ViewBooking() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("bookings")) || [];

    setBookings(data);

  }, []);

  return (
    <div>

      <h2>View Bookings</h2>

      {bookings.length === 0 ? (

        <h3>No Bookings Found</h3>

      ) : (

        bookings.map((h) => {

          return (
            <div key={h.id}>

              <h3>{h.roomName}</h3>

              <p>Guest: {h.guest}</p>

              <p>Price: ₹{h.price}</p>

              <p>Nights: {h.nights}</p>

              <p>Total: ₹{h.total}</p>

              <hr />

            </div>
          );

        })

      )}

    </div>
  );
}

export default ViewBooking;
