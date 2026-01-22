import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addSeat, getAllTheatres } from "../../api/api";

const validationSchema = Yup.object().shape({
  theatreId: Yup.number().required("Theatre is required"),
  rowLabel: Yup.string()
    .max(1, "Row label must be a single character")
    .required("Row label is required"),
  seatNumber: Yup.number()
    .positive("Seat number must be positive")
    .required("Seat number is required"),
});

const AddSeats = () => {
  const [theatres, setTheatres] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTheatres = async () => {
      try {
        const response = await getAllTheatres();
        const theatresData = Array.isArray(response.data) ? response.data : [];
        setTheatres(theatresData);
      } catch (error) {
        setMessage({
          type: "error",
          text: `Failed to load theatres. Please try again.`,
        });
      }
    };
    fetchTheatres();
  }, []);

  const formik = useFormik({
    initialValues: {
      theatreId: "",
      rowLabel: "",
      seatNumber: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setMessage({ type: "", text: "" });

      try {
        const seatData = {
          theatreId: parseInt(values.theatreId),
          rowLabel: values.rowLabel.toUpperCase(),
          seatNumber: parseInt(values.seatNumber),
        };

        await addSeat(seatData);
        setMessage({
          type: "success",
          text: `✓ Seat ${seatData.rowLabel}${seatData.seatNumber} added successfully!`,
        });
        formik.setValues({
          ...values,
          rowLabel: "",
          seatNumber: "",
        });
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Failed to add seat. Please try again.",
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
        <h4 className="mb-0 fw-bold text-white">Add Seats</h4>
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

          <div className="col-md-3">
            <label htmlFor="rowLabel" className="form-label fw-5">
              Row (A-Z)
            </label>
            <input
              type="text"
              className={`form-control form-control-lg ${
                formik.touched.rowLabel && formik.errors.rowLabel
                  ? "is-invalid"
                  : ""
              }`}
              id="rowLabel"
              name="rowLabel"
              value={formik.values.rowLabel}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="A, B, C..."
              maxLength="1"
            />
            {formik.touched.rowLabel && formik.errors.rowLabel && (
              <div className="invalid-feedback d-block">
                {formik.errors.rowLabel}
              </div>
            )}
          </div>

          <div className="col-md-3">
            <label htmlFor="seatNumber" className="form-label fw-5">
              Seat Number
            </label>
            <input
              type="number"
              className={`form-control form-control-lg ${
                formik.touched.seatNumber && formik.errors.seatNumber
                  ? "is-invalid"
                  : ""
              }`}
              id="seatNumber"
              name="seatNumber"
              value={formik.values.seatNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              min="1"
            />
            {formik.touched.seatNumber && formik.errors.seatNumber && (
              <div className="invalid-feedback d-block">
                {formik.errors.seatNumber}
              </div>
            )}
          </div>

          <div className="col-12">
            <button
              type="submit"
              className="btn btn-primary btn-lg fw-5"
              disabled={loading || !formik.isValid}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Adding...
                </>
              ) : (
                "+ Add Seat"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddSeats;
