import React from "react";
import { useLocation, Link } from "react-router-dom";

function Confirmation() {
  const { state } = useLocation();
  if (!state) return <p>No booking found!</p>;

  return (
    <div className="page">
      <h1>Booking Confirmed!</h1>
      <p><strong>Booking ID:</strong> {state.bookingId}</p>
      <p><strong>Movie:</strong> {state.movie.title}</p>
      <p><strong>Name:</strong> {state.name}</p>
      <p><strong>Email:</strong> {state.email}</p>
      <p><strong>Mobile:</strong> {state.mobile}</p>
      <Link to="/" className="btn">Back to Movies</Link>
    </div>
  );
}

export default Confirmation;
