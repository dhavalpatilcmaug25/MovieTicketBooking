import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addShowtime, getAllMovies, getAllTheatres } from "../../api/api";

const validationSchema = Yup.object().shape({
  movieId: Yup.number().required("Movie is required"),
  theatreId: Yup.number().required("Theatre is required"),
  startTime: Yup.string().required("Date & Time is required"),
  priceInr: Yup.number()
    .positive("Price must be positive")
    .required("Price is required"),
});

const AddShowtime = () => {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setDataLoading(true);
      try {
        const [moviesRes, theatresRes] = await Promise.all([
          getAllMovies(),
          getAllTheatres(),
        ]);

        const moviesData = Array.isArray(moviesRes.data) ? moviesRes.data : [];
        const theatresData = Array.isArray(theatresRes.data)
          ? theatresRes.data
          : [];

        setMovies(moviesData);
        setTheatres(theatresData);
      } catch (error) {
        setMessage({
          type: "error",
          text: `Failed to load data. Please check if the backend is running.`,
        });
      } finally {
        setDataLoading(false);
      }
    };
    fetchData();
  }, []);

  const formik = useFormik({
    initialValues: {
      movieId: "",
      theatreId: "",
      startTime: "",
      priceInr: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setMessage({ type: "", text: "" });

      try {
        const showtimeData = {
          movieId: parseInt(values.movieId),
          theatreId: parseInt(values.theatreId),
          startTime: values.startTime,
          priceInr: parseInt(values.priceInr),
        };

        await addShowtime(showtimeData);
        setMessage({ type: "success", text: "✓ Showtime added successfully!" });
        formik.resetForm();
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Failed to add showtime. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div
      className="p-4 rounded-3"
      style={{ background: "rgba(255,255,255,0.08)" }}
    >
      <div className="d-flex align-items-center gap-2 mb-4">
        <h4 className="mb-0 fw-bold text-white">Add Showtime</h4>
      </div>

      {message.text && (
        <div
          className={`alert alert-${
            message.type === "success" ? "success" : "danger"
          } alert-dismissible fade show`}
          role="alert"
        >
          {message.text}
          <button
            type="button"
            className="btn-close"
            onClick={() => setMessage({ type: "", text: "" })}
          ></button>
        </div>
      )}

      {dataLoading && (
        <div className="alert alert-info">
          <div
            className="spinner-border spinner-border-sm me-2"
            role="status"
          ></div>
          Loading movies and theatres...
        </div>
      )}

      <form onSubmit={formik.handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="movieId" className="form-label fw-5">
              Movie
            </label>
            <select
              className={`form-select form-select-lg ${
                formik.touched.movieId && formik.errors.movieId
                  ? "is-invalid"
                  : ""
              }`}
              id="movieId"
              name="movieId"
              value={formik.values.movieId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">Select a movie</option>
              {movies.map((movie) => (
                <option key={movie.id} value={movie.id}>
                  {movie.title}
                </option>
              ))}
            </select>
            {formik.touched.movieId && formik.errors.movieId && (
              <div className="invalid-feedback d-block">
                {formik.errors.movieId}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="theatreId" className="form-label fw-5">
              Theatre
            </label>
            <select
              className={`form-select form-select-lg ${
                formik.touched.theatreId && formik.errors.theatreId
                  ? "is-invalid"
                  : ""
              }`}
              id="theatreId"
              name="theatreId"
              value={formik.values.theatreId}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              <option value="">Select a theatre</option>
              {theatres.map((theatre) => (
                <option key={theatre.id} value={theatre.id}>
                  {theatre.name} - {theatre.city}
                </option>
              ))}
            </select>
            {formik.touched.theatreId && formik.errors.theatreId && (
              <div className="invalid-feedback d-block">
                {formik.errors.theatreId}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="startTime" className="form-label fw-5">
              Date & Time
            </label>
            <input
              type="datetime-local"
              className={`form-control form-control-lg ${
                formik.touched.startTime && formik.errors.startTime
                  ? "is-invalid"
                  : ""
              }`}
              id="startTime"
              name="startTime"
              value={formik.values.startTime}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.startTime && formik.errors.startTime && (
              <div className="invalid-feedback d-block">
                {formik.errors.startTime}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="priceInr" className="form-label fw-5">
              Ticket Price (₹)
            </label>
            <input
              type="number"
              className={`form-control form-control-lg ${
                formik.touched.priceInr && formik.errors.priceInr
                  ? "is-invalid"
                  : ""
              }`}
              id="priceInr"
              name="priceInr"
              value={formik.values.priceInr}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              min="1"
            />
            {formik.touched.priceInr && formik.errors.priceInr && (
              <div className="invalid-feedback d-block">
                {formik.errors.priceInr}
              </div>
            )}
          </div>

          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary btn-lg fw-5"
              disabled={loading || !formik.isValid || dataLoading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Adding...
                </>
              ) : (
                "+ Add Showtime"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddShowtime;
