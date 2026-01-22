import { useState, useEffect } from "react";
import { getAllBookings } from "../../api/api";
import { useAuth } from "../../context/AuthContext";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await getAllBookings();
        console.log("All bookings from backend:", response.data);
        console.log("Current user:", user);

        if (!user) {
          console.warn("User not loaded yet");
          setBookings([]);
          setLoading(false);
          return;
        }

        const currentUserId = user.id || user.userId;
        console.log("Filtering for user ID:", currentUserId);

        const userBookings = response.data.filter((booking) => {
          const bookingUserId = booking.user_id;
          console.log(
            `Booking ${
              booking.id
            }: user_id=${bookingUserId}, current user ID=${currentUserId}, matches=${
              bookingUserId === currentUserId ||
              String(bookingUserId) === String(currentUserId)
            }`
          );
          return (
            bookingUserId === currentUserId ||
            String(bookingUserId) === String(currentUserId)
          );
        });

        console.log("Filtered user bookings:", userBookings);

        if (userBookings.length > 0) {
          console.log(
            "First booking structure:",
            JSON.stringify(userBookings[0], null, 2)
          );
        }
        setBookings(userBookings);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        setError("Failed to load bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  if (authLoading) {
    return (
      <div className="d-flex justify-content-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="alert alert-warning" role="alert">
        Please log in to view your bookings.
      </div>
    );
  }

  return (
    <div>
      <h4 className="mb-4">My Bookings</h4>
      {error && (
        <div
          className="alert alert-danger alert-dismissible fade show"
          role="alert"
        >
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError("")}
          ></button>
        </div>
      )}
      {bookings.length === 0 ? (
        <div className="alert alert-info" role="alert">
          You have no bookings yet. Start browsing movies to book tickets!
        </div>
      ) : (
        <div className="row">
          {bookings.map((booking) => (
            <div key={booking.id} className="col-md-6 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">
                    {booking.showtime?.movie_title || "Movie"}
                  </h5>
                  <p className="card-text">
                    <strong>Theatre:</strong>{" "}
                    {booking.showtime?.theatre_name || "N/A"}
                  </p>
                  <p className="card-text">
                    <strong>City:</strong>{" "}
                    {booking.showtime?.theatre_city || "N/A"}
                  </p>
                  <p className="card-text">
                    <strong>Date & Time:</strong>{" "}
                    {booking.showtime?.start_time
                      ? new Date(booking.showtime.start_time).toLocaleString()
                      : "N/A"}
                  </p>
                  <p className="card-text">
                    <strong>Amount:</strong> ₹
                    {booking.total_amount_inr || booking.totalAmountInr || 0}
                  </p>
                  <p className="card-text">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        booking.bookingStatus === "CONFIRMED" ||
                        booking.booking_status === "CONFIRMED"
                          ? "bg-success"
                          : "bg-warning"
                      }`}
                    >
                      {booking.bookingStatus ||
                        booking.booking_status ||
                        "CONFIRMED"}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
