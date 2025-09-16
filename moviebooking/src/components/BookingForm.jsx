import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import movies from "../movies";

function BookingForm() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = "BID" + Math.floor(1000 + Math.random() * 9000);
    navigate("/confirmation", { state: { ...form, movie, bookingId } });
  };

  return (
    <div className="page">
      <h1>Book Seat for {movie.title}</h1>
      <form onSubmit={handleSubmit} className="form">
        <input type="text" name="name" placeholder="Name" required onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
        <input type="tel" name="mobile" placeholder="Mobile" required onChange={handleChange} />
        <button type="submit" className="btn">Submit</button>
      </form>
    </div>
  );
}

export default BookingForm;
