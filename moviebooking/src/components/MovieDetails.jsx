import React from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../movies";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  return (
    <div className="page">
      <h1>{movie.title}</h1>
      <img src={movie.image} alt={movie.title} className="big-img" />
      <p>{movie.description}</p>
      <Link to={`/book/${movie.id}`} className="btn">Book Seat</Link>
      <br />
      <Link to="/" className="btn">Back to Movies</Link>
    </div>
  );
}

export default MovieDetails;
