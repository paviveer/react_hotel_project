
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import BookRoom from "./BookRoom";
import ViewBooking from "./ViewBooking";
import PageNotFound from "./PageNotFound";

const App = () => {
  return (
    <BrowserRouter>

      <Link to="/">Home</Link>
      <br />

      <Link to="/viewbooking">View Booking</Link>
      <br />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/book/:id" element={<BookRoom />} />

        <Route path="/viewbooking" element={<ViewBooking />} />

        <Route path="*" element={<PageNotFound />} />

      </Routes>

    </BrowserRouter>
  );
};

export default App;
