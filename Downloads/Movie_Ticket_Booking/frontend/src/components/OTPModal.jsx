import { useState } from "react";

const OTPModal = ({ otp, onSubmit, onCancel, loading }) => {
  const [enteredOtp, setEnteredOtp] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");

    if (!enteredOtp.trim()) {
      setError("Please enter OTP");
      return;
    }

    if (enteredOtp !== otp) {
      setError("Invalid OTP. Please try again.");
      setEnteredOtp("");
      return;
    }

    onSubmit();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Verify OTP</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onCancel}
              disabled={loading}
            ></button>
          </div>
          <div className="modal-body">
            <p className="text-muted mb-3">
              An OTP has been sent to your registered email. Please enter it
              below.
            </p>

            <div className="alert alert-info text-center mb-3">
              <strong>OTP for this session:</strong>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "#28a745",
                  letterSpacing: "4px",
                  margin: "10px 0",
                  fontFamily: "'Courier New', monospace",
                }}
              >
                {otp}
              </div>
              <small className="text-muted">(For demo purposes only)</small>
            </div>

            <div className="mb-3">
              <label htmlFor="otpInput" className="form-label">
                Enter OTP
              </label>
              <input
                type="text"
                className={`form-control form-control-lg ${
                  error ? "is-invalid" : ""
                }`}
                id="otpInput"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                disabled={loading}
                style={{
                  textAlign: "center",
                  letterSpacing: "2px",
                  fontSize: "18px",
                }}
              />
              {error && <div className="invalid-feedback d-block">{error}</div>}
            </div>

            <div className="d-grid gap-2">
              <button
                className="btn btn-primary btn-lg"
                onClick={handleSubmit}
                disabled={loading || !enteredOtp}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Verifying...
                  </>
                ) : (
                  "Verify OTP"
                )}
              </button>
              <button
                className="btn btn-secondary btn-lg"
                onClick={onCancel}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPModal;
