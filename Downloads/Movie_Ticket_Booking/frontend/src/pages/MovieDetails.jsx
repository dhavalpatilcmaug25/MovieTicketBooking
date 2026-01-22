import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById, getAllTheatres } from "../api/api";
import { useAuth } from "../context/AuthContext";
import SeatSelection from "../components/SeatSelection";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [selectedTheatre, setSelectedTheatre] = useState("");
  const [selectedShowtime, setSelectedShowtime] = useState("");
  const [selectedSeat, setSelectedSeat] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieRes, theatresRes] = await Promise.all([
          getMovieById(id),
          getAllTheatres(),
        ]);
        setMovie(movieRes.data);
        // Use showtimes from movie response
        const movieShowtimes = movieRes.data.showtimes || [];
        console.log("Movie showtimes:", movieShowtimes); // Debug log
        console.log("Theatres:", theatresRes.data); // Debug log
        setShowtimes(movieShowtimes);
        setTheatres(theatresRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Debug effect to log filtered showtimes
  useEffect(() => {
    if (selectedTheatre) {
      console.log("Filtering showtimes for theatre:", selectedTheatre);
      console.log("All showtimes:", showtimes);
      const filtered = showtimes.filter((st) => {
        const theatreId = st.theatreId || st.theatre_id;
        const selectedId = parseInt(selectedTheatre);
        const matches =
          theatreId === selectedId ||
          theatreId === selectedTheatre ||
          String(theatreId) === String(selectedTheatre);
        console.log(
          `Showtime ${st.id}: theatreId=${theatreId}, selectedId=${selectedId}, matches=${matches}`
        );
        return matches;
      });
      console.log("Filtered showtimes:", filtered);
    }
  }, [selectedTheatre, showtimes]);

  const filteredShowtimes = selectedTheatre
    ? showtimes.filter((st) => {
        const theatreId = st.theatreId || st.theatre_id;
        const selectedId = parseInt(selectedTheatre);
        // Handle both string and number comparisons
        return (
          theatreId === selectedId ||
          theatreId === selectedTheatre ||
          String(theatreId) === String(selectedTheatre)
        );
      })
    : showtimes;

  const handleBookNow = () => {
    if (!selectedShowtime) {
      alert("Please select a showtime");
      return;
    }
    if (!user) {
      navigate("/login");
      return;
    }

    const showtime = showtimes.find(
      (st) => st.id === parseInt(selectedShowtime)
    );
    if (showtime) {
      const theatre = theatres.find((t) => t.id === parseInt(selectedTheatre));
      navigate("/payment", {
        state: {
          movie,
          showtime: {
            ...showtime,
            theatreName: showtime.theatre_name || showtime.theatreName,
            theatreCity: showtime.theatre_city || showtime.theatreCity,
            startTime: showtime.start_time || showtime.startTime,
            priceInr: showtime.price_inr || showtime.priceInr,
          },
          theatre: theatre || {
            id: showtime.theatreId || showtime.theatre_id,
            name: showtime.theatre_name || showtime.theatreName,
            city: showtime.theatre_city || showtime.theatreCity,
          },
          seat: selectedSeat,
        },
      });
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger" role="alert">
          Movie not found
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            {movie.posterUrl || movie.poster_url ? (
              <img
                src={movie.posterUrl || movie.poster_url}
                className="card-img-top"
                alt={movie.title}
                style={{ height: "500px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x500?text=No+Image+Available";
                }}
              />
            ) : (
              <div
                className="d-flex align-items-center justify-content-center bg-light"
                style={{ height: "500px" }}
              >
                <span className="text-muted">No Image Available</span>
              </div>
            )}
          </div>
        </div>
        <div className="col-md-8">
          <h2 className="mb-3 fw-bold text-white">{movie.title}</h2>
          <div className="mb-3">
            <p className="mb-2">
              <strong>Genre:</strong>{" "}
              <span className="badge bg-secondary">{movie.genre || "N/A"}</span>
            </p>
            <p className="mb-2">
              <strong>Duration:</strong>{" "}
              {movie.durationMins || movie.duration_mins || "N/A"} minutes
            </p>
            <p className="mb-2">
              <strong>Language:</strong> {movie.language || "N/A"}
            </p>
            <p className="mb-2">
              <strong>Rating:</strong>{" "}
              <span className="badge bg-info">{movie.rating || "N/A"}</span>
            </p>
          </div>
          <div className="mt-4">
            <h5>Description</h5>
            <p className="text-muted">
              {movie.description || "No description available."}
            </p>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-4 fw-bold text-white">
                Book Tickets
              </h4>
              {showtimes.length === 0 && (
                <div className="alert alert-warning" role="alert">
                  No showtimes available for this movie. Please check back
                  later.
                </div>
              )}
              <div className="mb-3">
                <label htmlFor="theatre" className="form-label">
                  Select Theatre
                </label>
                <select
                  className="form-select"
                  id="theatre"
                  value={selectedTheatre}
                  onChange={(e) => {
                    const theatreId = e.target.value;
                    console.log("Selected theatre:", theatreId); // Debug log
                    console.log("Available showtimes:", showtimes); // Debug log
                    setSelectedTheatre(theatreId);
                    setSelectedShowtime("");
                  }}
                >
                  <option value="">Select a theatre</option>
                  {theatres.map((theatre) => (
                    <option key={theatre.id} value={theatre.id}>
                      {theatre.name} - {theatre.city}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTheatre && (
                <div className="mb-3">
                  <label htmlFor="showtime" className="form-label">
                    Select Showtime{" "}
                    {filteredShowtimes.length > 0 &&
                      `(${filteredShowtimes.length} available)`}
                  </label>
                  <select
                    className="form-select"
                    id="showtime"
                    value={selectedShowtime}
                    onChange={(e) => setSelectedShowtime(e.target.value)}
                  >
                    <option value="">Select a showtime</option>
                    {filteredShowtimes.length === 0 ? (
                      <option disabled>
                        No showtimes available for this theatre
                      </option>
                    ) : (
                      filteredShowtimes.map((st) => (
                        <option key={st.id} value={st.id}>
                          {new Date(
                            st.start_time || st.startTime
                          ).toLocaleString()}{" "}
                          - ₹{st.price_inr || st.priceInr || st.price || 0}
                        </option>
                      ))
                    )}
                  </select>
                  {filteredShowtimes.length === 0 && selectedTheatre && (
                    <small className="text-muted">
                      No showtimes found for the selected theatre. Try selecting
                      a different theatre.
                    </small>
                  )}
                </div>
              )}

              {selectedShowtime && (
                <div className="mb-4">
                  <SeatSelection
                    selectedSeat={selectedSeat}
                    onSeatSelect={setSelectedSeat}
                  />
                </div>
              )}

              <button
                className="btn btn-primary btn-lg"
                onClick={handleBookNow}
                disabled={!selectedShowtime}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
