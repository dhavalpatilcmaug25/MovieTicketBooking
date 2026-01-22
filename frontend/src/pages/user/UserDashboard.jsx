import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Browse from "./Browse";
import MyBookings from "./MyBookings";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("browse");
  const [refetchKey, setRefetchKey] = useState(0);
  const [successMessage, setSuccessMessage] = useState("");
  const location = useLocation();

  useEffect(() => {
    if (location.state?.bookingSuccess) {
      setSuccessMessage(
        location.state.message || "Booking confirmed successfully!"
      );
      setActiveTab("bookings");
      setRefetchKey((prev) => prev + 1);

      window.history.replaceState({}, document.title);

      setTimeout(() => setSuccessMessage(""), 5000);
    }
  }, [location]);

  return (
    <div className="container my-5">
      <h2 className="mb-4">User Dashboard</h2>

      {successMessage && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {successMessage}
          <button
            type="button"
            className="btn-close"
            onClick={() => setSuccessMessage("")}
          ></button>
        </div>
      )}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "browse" ? "active" : ""}`}
            onClick={() => setActiveTab("browse")}
          >
            Browse
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            My Bookings
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {activeTab === "browse" && <Browse />}
        {activeTab === "bookings" && <MyBookings key={refetchKey} />}
      </div>
    </div>
  );
};

export default UserDashboard;
