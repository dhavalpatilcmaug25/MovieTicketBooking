import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  addMovie,
  getAllMovies,
  updateMovie,
  deleteMovie,
} from "../../api/api";

const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  genre: Yup.string().required("Genre is required"),
  durationMins: Yup.number()
    .positive("Duration must be positive")
    .required("Duration is required"),
  language: Yup.string().required("Language is required"),
  rating: Yup.string().required("Rating is required"),
  posterUrl: Yup.string()
    .url("Must be a valid URL")
    .required("Poster URL is required"),
  description: Yup.string()
    .min(10, "Description must be at least 10 characters")
    .required("Description is required"),
});

const AddMovie = () => {
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [moviesLoading, setMoviesLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const formik = useFormik({
    initialValues: {
      title: "",
      genre: "",
      durationMins: "",
      language: "",
      rating: "",
      posterUrl: "",
      description: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setMessage({ type: "", text: "" });

      try {
        const movieData = {
          title: values.title,
          genre: values.genre,
          duration_mins: parseInt(values.durationMins),
          description: values.description,
          language: values.language,
          rating: values.rating,
          poster_url: values.posterUrl,
        };

        if (editingId) {
          await updateMovie(editingId, movieData);
          setMessage({
            type: "success",
            text: "✓ Movie updated successfully!",
          });
          setEditingId(null);
        } else {
          await addMovie(movieData);
          setMessage({
            type: "success",
            text: "✓ Movie added successfully!",
          });
        }

        formik.resetForm();
        fetchMovies();
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Failed to save movie. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    },
  });

  // Fetch all movies
  const fetchMovies = async () => {
    setMoviesLoading(true);
    try {
      const response = await getAllMovies();
      setMovies(response.data || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovies([]);
    } finally {
      setMoviesLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleEdit = (movie) => {
    setEditingId(movie.id);
    formik.setValues({
      title: movie.title || "",
      genre: movie.genre || "",
      durationMins: movie.duration_mins || "",
      language: movie.language || "",
      rating: movie.rating || "",
      posterUrl: movie.poster_url || "",
      description: movie.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle delete
  const handleDelete = async (id) => {
    setMoviesLoading(true);
    try {
      await deleteMovie(id);
      setMessage({
        type: "success",
        text: "✓ Movie deleted successfully!",
      });
      setDeleteConfirmId(null);
      fetchMovies();
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Failed to delete movie. Please try again.",
      });
    } finally {
      setMoviesLoading(false);
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingId(null);
    formik.resetForm();
  };

  return (
    <div
      className="p-4 rounded-3"
      style={{ background: "rgba(255,255,255,0.08)" }}
    >
      <div className="d-flex align-items-center gap-2 mb-4">
        <h4 className="mb-0 fw-bold text-white">Add Movie</h4>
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

      <form onSubmit={formik.handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="title" className="form-label fw-5">
              Title
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.title && formik.errors.title ? "is-invalid" : ""
              }`}
              id="title"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.title && formik.errors.title && (
              <div className="invalid-feedback d-block">
                {formik.errors.title}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="genre" className="form-label fw-5">
              Genre
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.genre && formik.errors.genre ? "is-invalid" : ""
              }`}
              id="genre"
              name="genre"
              value={formik.values.genre}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.genre && formik.errors.genre && (
              <div className="invalid-feedback d-block">
                {formik.errors.genre}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="durationMins" className="form-label fw-5">
              Duration (minutes)
            </label>
            <input
              type="number"
              className={`form-control form-control-lg ${
                formik.touched.durationMins && formik.errors.durationMins
                  ? "is-invalid"
                  : ""
              }`}
              id="durationMins"
              name="durationMins"
              value={formik.values.durationMins}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.durationMins && formik.errors.durationMins && (
              <div className="invalid-feedback d-block">
                {formik.errors.durationMins}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="language" className="form-label fw-5">
              Language
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.language && formik.errors.language
                  ? "is-invalid"
                  : ""
              }`}
              id="language"
              name="language"
              value={formik.values.language}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.language && formik.errors.language && (
              <div className="invalid-feedback d-block">
                {formik.errors.language}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="rating" className="form-label fw-5">
              Rating (PG-13, R, U/A, etc)
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.rating && formik.errors.rating
                  ? "is-invalid"
                  : ""
              }`}
              id="rating"
              name="rating"
              value={formik.values.rating}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.rating && formik.errors.rating && (
              <div className="invalid-feedback d-block">
                {formik.errors.rating}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <label htmlFor="posterUrl" className="form-label fw-5">
              Poster URL
            </label>
            <input
              type="url"
              className={`form-control form-control-lg ${
                formik.touched.posterUrl && formik.errors.posterUrl
                  ? "is-invalid"
                  : ""
              }`}
              id="posterUrl"
              name="posterUrl"
              value={formik.values.posterUrl}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="https://example.com/poster.jpg"
            />
            {formik.touched.posterUrl && formik.errors.posterUrl && (
              <div className="invalid-feedback d-block">
                {formik.errors.posterUrl}
              </div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="description" className="form-label fw-5">
              Description
            </label>
            <textarea
              className={`form-control form-control-lg ${
                formik.touched.description && formik.errors.description
                  ? "is-invalid"
                  : ""
              }`}
              id="description"
              name="description"
              rows="4"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            ></textarea>
            {formik.touched.description && formik.errors.description && (
              <div className="invalid-feedback d-block">
                {formik.errors.description}
              </div>
            )}
          </div>

          <div className="col-12">
            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary btn-lg fw-5"
                disabled={loading || !formik.isValid}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    {editingId ? "Updating..." : "Adding..."}
                  </>
                ) : editingId ? (
                  "✓ Update Movie"
                ) : (
                  "+ Add Movie"
                )}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary btn-lg fw-5"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </form>

      <div className="mt-5">
        <h4 className="fw-bold mb-4">Movies List</h4>

        {moviesLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : movies.length === 0 ? (
          <div className="alert alert-info">
            No movies found. Add a movie to get started!
          </div>
        ) : (
          <div className="row g-3">
            {movies.map((movie) => (
              <div key={movie.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0">
                  {movie.poster_url && (
                    <img
                      src={movie.poster_url}
                      className="card-img-top"
                      alt={movie.title}
                      style={{
                        height: "250px",
                        objectFit: "cover",
                      }}
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{movie.title}</h5>
                    <p className="card-text small text-muted mb-2">
                      <span className="badge bg-info me-2">{movie.genre}</span>
                      <span className="badge bg-warning">{movie.rating}</span>
                    </p>
                    <p className="card-text small">
                      <strong>Language:</strong> {movie.language}
                    </p>
                    <p className="card-text small">
                      <strong>Duration:</strong> {movie.duration_mins} mins
                    </p>
                    <p
                      className="card-text small text-truncate"
                      title={movie.description}
                    >
                      <strong>Description:</strong> {movie.description}
                    </p>
                    <div className="mt-auto d-flex gap-2">
                      <button
                        className="btn btn-sm btn-warning flex-grow-1"
                        onClick={() => handleEdit(movie)}
                        disabled={moviesLoading}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger flex-grow-1"
                        onClick={() => setDeleteConfirmId(movie.id)}
                        disabled={moviesLoading}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

                {deleteConfirmId === movie.id && (
                  <div
                    className="modal d-block"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                    tabIndex="-1"
                  >
                    <div className="modal-dialog modal-dialog-centered">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h5 className="modal-title">Confirm Delete</h5>
                          <button
                            type="button"
                            className="btn-close"
                            onClick={() => setDeleteConfirmId(null)}
                          ></button>
                        </div>
                        <div className="modal-body">
                          Are you sure you want to delete{" "}
                          <strong>{movie.title}</strong>? This action cannot be
                          undone.
                        </div>
                        <div className="modal-footer">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => setDeleteConfirmId(null)}
                            disabled={moviesLoading}
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => handleDelete(movie.id)}
                            disabled={moviesLoading}
                          >
                            {moviesLoading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Deleting...
                              </>
                            ) : (
                              "Delete"
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddMovie;
