import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  addTheatre,
  getAllTheatres,
  updateTheatre,
  deleteTheatre,
} from "../../api/api";

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Theatre name is required"),
  city: Yup.string().required("City is required"),
});

const AddTheatre = () => {
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [theatres, setTheatres] = useState([]);
  const [theatresLoading, setTheatresLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      city: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setMessage({ type: "", text: "" });

      try {
        if (editingId) {
          await updateTheatre(editingId, values);
          setMessage({
            type: "success",
            text: "✓ Theatre updated successfully!",
          });
          setEditingId(null);
        } else {
          await addTheatre(values);
          setMessage({
            type: "success",
            text: "✓ Theatre added successfully!",
          });
        }

        formik.resetForm();
        fetchTheatres();
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Failed to save theatre. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    },
  });

  // Fetch all theatres
  const fetchTheatres = async () => {
    setTheatresLoading(true);
    try {
      const response = await getAllTheatres();
      setTheatres(response.data || []);
    } catch (error) {
      console.error("Error fetching theatres:", error);
      setTheatres([]);
    } finally {
      setTheatresLoading(false);
    }
  };

  useEffect(() => {
    fetchTheatres();
  }, []);

  const handleEdit = (theatre) => {
    setEditingId(theatre.id);
    formik.setValues({
      name: theatre.name || "",
      city: theatre.city || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle delete
  const handleDelete = async (id) => {
    setTheatresLoading(true);
    try {
      await deleteTheatre(id);
      setMessage({
        type: "success",
        text: "✓ Theatre deleted successfully!",
      });
      setDeleteConfirmId(null);
      fetchTheatres();
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Failed to delete theatre. Please try again.",
      });
    } finally {
      setTheatresLoading(false);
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
        <h4 className="mb-0 fw-bold text-white">
          {editingId ? "Edit Theatre" : "Add Theatre"}
        </h4>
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
          <div className="col-12">
            <label htmlFor="name" className="form-label fw-5 text-white">
              Theatre Name
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.name && formik.errors.name ? "is-invalid" : ""
              }`}
              id="name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.name && formik.errors.name && (
              <div className="invalid-feedback d-block">
                {formik.errors.name}
              </div>
            )}
          </div>

          <div className="col-12">
            <label htmlFor="city" className="form-label fw-5 text-white">
              City
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.city && formik.errors.city ? "is-invalid" : ""
              }`}
              id="city"
              name="city"
              value={formik.values.city}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.city && formik.errors.city && (
              <div className="invalid-feedback d-block">
                {formik.errors.city}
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
                  "✓ Update Theatre"
                ) : (
                  "+ Add Theatre"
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

      {/* Theatres List */}
      <div className="mt-5">
        <h5 className="fw-bold text-white mb-4">Theatres List</h5>

        {theatresLoading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : theatres.length === 0 ? (
          <div className="alert alert-info">
            No theatres found. Add a theatre to get started!
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-bordered ">
              <thead>
                <tr>
                  <th>Theatre Name</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {theatres.map((theatre) => (
                  <tr key={theatre.id}>
                    <td className="fw-bold">{theatre.name}</td>
                    <td>{theatre.city}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => handleEdit(theatre)}
                          disabled={theatresLoading}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => setDeleteConfirmId(theatre.id)}
                          disabled={theatresLoading}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {deleteConfirmId && (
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
                  Are you sure you want to delete this theatre? This action
                  cannot be undone.
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setDeleteConfirmId(null)}
                    disabled={theatresLoading}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(deleteConfirmId)}
                    disabled={theatresLoading}
                  >
                    {theatresLoading ? (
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
    </div>
  );
};

export default AddTheatre;
