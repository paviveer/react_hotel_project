
import React from "react";
import { useParams } from "react-router-dom";
import BookForm from "./BookForm";

function BookRoom() {

  const { id } = useParams();

  const rooms = [
    { id: 1, name: "Deluxe Suite", price: 3500 },
    { id: 2, name: "Standard Room", price: 1800 },
    { id: 3, name: "Double Room", price: 2500 }
  ];

  const fi = rooms.find((h) => h.id === Number(id));

  if (!fi) {
    return <h2>Room not found!</h2>;
  }

  return (
    <div>

      <h2>Selected Room</h2>

      <h3>{fi.name}</h3>
      <h3>Price: ₹{fi.price}</h3>

      <BookForm fi={fi} />

    </div>
  );
}

export default BookRoom;
