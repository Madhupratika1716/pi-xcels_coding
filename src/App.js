import React, { useState, useEffect } from 'react';
import './App.css';

function MovieList({ onMovieClick }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch('/api/movies');
        const movies = await response.json();
        setMovies(movies);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  if (loading) {
    return <div className="loading">Loading movies...</div>;
  }

  return (
    <div className="movie-list">
      <h1>Movie Database</h1>
      <div className="movies-grid">
        {movies.map(movie => (
          <div 
            key={movie.id} 
            className="movie-card"
            onClick={() => onMovieClick(movie.id)}
          >
            <h3 className="movie-title">{movie.title}</h3>
            {movie.tagline && <p className="movie-tagline">{movie.tagline}</p>}
            <div className="movie-rating">
              <span className="rating-label">Rating:</span>
              <span className="rating-value">{movie.vote_average}/10</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieDetail({ movie, onBack }) {
  if (!movie) {
    return <div className="loading">Loading movie details...</div>;
  }

  const formatDate = (dateString) => {
    const [day, month, year] = dateString.split('/');
    const date = new Date(`${year}-${month}-${day}`);
    return date.toLocaleDateString();
  };

  return (
    <div className="movie-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to Movies
      </button>
      <div className="movie-info">
        <h1 className="movie-title">{movie.title}</h1>
        {movie.tagline && <p className="movie-tagline">"{movie.tagline}"</p>}
        
        <div className="movie-details">
          <div className="detail-item">
            <span className="detail-label">Original Title:</span>
            <span className="detail-value">{movie.original_title}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Release Date:</span>
            <span className="detail-value">{formatDate(movie.release_date)}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Runtime:</span>
            <span className="detail-value">{movie.runtime} minutes</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Status:</span>
            <span className="detail-value">{movie.status}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Rating:</span>
            <span className="detail-value">{movie.vote_average}/10 ({movie.vote_count} votes)</span>
          </div>
        </div>
        
        <div className="movie-overview">
          <h2>Overview</h2>
          <p>{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    if (selectedMovieId) {
      async function getMovie() {
        try {
          const response = await fetch(`/api/movies/${selectedMovieId}`);
          const movie = await response.json();
          setSelectedMovie(movie);
        } catch (error) {
          console.error('Error fetching movie:', error);
        }
      }
      getMovie();
    }
  }, [selectedMovieId]);

  const handleMovieClick = (movieId) => {
    setSelectedMovieId(movieId);
  };

  const handleBack = () => {
    setSelectedMovieId(null);
    setSelectedMovie(null);
  };

  return (
    <div className="App">
      {selectedMovieId ? (
        <MovieDetail movie={selectedMovie} onBack={handleBack} />
      ) : (
        <MovieList onMovieClick={handleMovieClick} />
      )}
    </div>
  );
}

export default App;
