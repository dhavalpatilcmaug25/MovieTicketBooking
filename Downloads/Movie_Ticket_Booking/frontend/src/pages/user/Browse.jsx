import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllMovies, getAllTheatres } from "../../api/api";

const Browse = () => {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesRes, theatresRes] = await Promise.all([
          getAllMovies(),
          getAllTheatres(),
        ]);

        console.log("Movies response:", moviesRes);
        console.log("Theatres response:", theatresRes);

        const moviesData = Array.isArray(moviesRes.data) ? moviesRes.data : [];
        const theatresData = Array.isArray(theatresRes.data)
          ? theatresRes.data
          : [];

        console.log("Movies data:", moviesData);
        console.log("Theatres data:", theatresData);

        setMovies(moviesData);
        setFilteredMovies(moviesData);
        setTheatres(theatresData);
      } catch (error) {
        console.error("Error fetching data:", error);
        console.error("Error details:", error.response?.data);
        console.error("Error status:", error.response?.status);

        setMovies([]);
        setFilteredMovies([]);
        setTheatres([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = [...movies];

    if (selectedGenre) {
      filtered = filtered.filter((movie) =>
        movie.genre?.toLowerCase().includes(selectedGenre.toLowerCase())
      );
    }

    if (selectedCity) {
      filtered = filtered.filter((movie) => {
        return true;
      });
    }

    setFilteredMovies(filtered);
  }, [selectedGenre, selectedCity, movies]);

  const genres = [
    ...new Set(movies.map((movie) => movie.genre).filter(Boolean)),
  ];
  const cities = [
    ...new Set(theatres.map((theatre) => theatre.city).filter(Boolean)),
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <label htmlFor="genreFilter" className="form-label">
            Filter by Genre
          </label>
          <select
            className="form-select"
            id="genreFilter"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label htmlFor="cityFilter" className="form-label">
            Filter by City
          </label>
          <select
            className="form-select"
            id="cityFilter"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        {filteredMovies.length === 0 ? (
          <div className="col-12">
            <p className="text-center">No movies found.</p>
          </div>
        ) : (
          filteredMovies.map((movie) => (
            <div key={movie.id} className="col-md-4 mb-4">
              <div className="card h-100">
                {(movie.posterUrl || movie.poster_url) && (
                  <img
                    src={movie.posterUrl || movie.poster_url}
                    className="card-img-top"
                    alt={movie.title}
                    style={{ height: "400px", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x400?text=No+Image";
                    }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text">
                    <strong>Genre:</strong> {movie.genre || "N/A"}
                  </p>
                  <p className="card-text">
                    <strong>Rating:</strong> {movie.rating || "N/A"}
                  </p>
                  <p className="card-text">
                    <small className="text-muted">
                      {movie.durationMins || movie.duration_mins} minutes
                    </small>
                  </p>
                </div>
                <div className="card-footer">
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Browse;
