import React from "react";
import { Link } from "react-router-dom";
import movies from "../movies";

function MovieList() {
  return (
    <div className="page">
      <h1>Movie List</h1>
      <div className="grid">
        {movies.map((movie) => (
          <div key={movie.id} className="card">
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            <Link to={`/movie/${movie.id}`} className="btn">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
