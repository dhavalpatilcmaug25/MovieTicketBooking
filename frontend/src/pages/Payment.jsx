import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createBooking } from "../api/api";
import { useAuth } from "../context/AuthContext";
import OTPModal from "../components/OTPModal";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { movie, showtime, theatre, seat } = location.state || {};
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [pendingBookingData, setPendingBookingData] = useState(null);

  // Normalize showtime data to handle both snake_case and camelCase
  const normalizedShowtime = showtime
    ? {
        id: showtime.id,
        startTime: showtime.startTime || showtime.start_time,
        priceInr:
          showtime.priceInr || showtime.price_inr || showtime.price || 0,
        theatreName: showtime.theatreName || showtime.theatre_name,
        theatreCity: showtime.theatreCity || showtime.theatre_city,
        theatreId: showtime.theatreId || showtime.theatre_id,
      }
    : null;

  // Debug logging
  if (showtime) {
    console.log("Payment page - Original showtime:", showtime);
    console.log("Payment page - Normalized showtime:", normalizedShowtime);
  }

  if (!movie || !normalizedShowtime || !user) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger" role="alert">
          Invalid booking information. Please try again.
          {!showtime && <div className="mt-2">Showtime data is missing.</div>}
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    setProcessing(true);
    setError("");

    try {
      const bookingData = {
        userId: user.userId,
        showtimeId: normalizedShowtime.id,
        totalAmountInr: normalizedShowtime.priceInr,
      };

      console.log("Creating booking with data:", bookingData);

      // Generate OTP (6 digits)
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);
      setPendingBookingData(bookingData);

      // Show OTP modal
      setShowOtpModal(true);
      setProcessing(false);
    } catch (err) {
      console.error("Payment error:", err);
      setError(err.message || "Payment initiation failed. Please try again.");
      setProcessing(false);
    }
  };

  const handleOtpVerified = async () => {
    setProcessing(true);
    setError("");

    try {
      // Simulate OTP verification delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const response = await createBooking(pendingBookingData);
      console.log("Booking created successfully:", response.data);

      setOtpVerified(true);
      setShowOtpModal(false);

      // Navigate to dashboard with success message
      navigate("/user/dashboard", {
        state: {
          bookingSuccess: true,
          message: "Booking confirmed successfully!",
        },
      });
    } catch (err) {
      console.error("Booking error:", err);
      console.error("Error response:", err.response);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Payment failed. Please try again."
      );
      setProcessing(false);
      setShowOtpModal(false);
    }
  };

  const handleOtpCancel = () => {
    setShowOtpModal(false);
    setGeneratedOtp("");
    setPendingBookingData(null);
  };

  return (
    <>
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Payment</h4>
              </div>
              <div className="card-body">
                <h5 className="card-title">{movie.title}</h5>
                <hr />
                <div className="mb-3">
                  <p>
                    <strong>Theatre:</strong>{" "}
                    {theatre?.name || normalizedShowtime.theatreName || "N/A"}
                  </p>
                  <p>
                    <strong>City:</strong>{" "}
                    {theatre?.city || normalizedShowtime.theatreCity || "N/A"}
                  </p>
                  <p>
                    <strong>Showtime:</strong>{" "}
                    {normalizedShowtime.startTime
                      ? new Date(normalizedShowtime.startTime).toLocaleString()
                      : "N/A"}
                  </p>
                  {seat && (
                    <p>
                      <strong>Seat:</strong> {seat}
                    </p>
                  )}
                  <p>
                    <strong>Amount:</strong> ₹{normalizedShowtime.priceInr || 0}
                  </p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <div className="d-grid gap-2">
                  <button
                    className="btn btn-success btn-lg"
                    onClick={handlePayment}
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Processing Payment...
                      </>
                    ) : (
                      "Pay Now"
                    )}
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => navigate(-1)}
                    disabled={processing}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showOtpModal && (
        <OTPModal
          otp={generatedOtp}
          onSubmit={handleOtpVerified}
          onCancel={handleOtpCancel}
          loading={processing}
        />
      )}
    </>
  );
};

export default Payment;
