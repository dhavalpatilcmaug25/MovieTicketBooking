import { useState } from "react";
import AddMovie from "./AddMovie";
import AddTheatre from "./AddTheatre";
import AddShowtime from "./AddShowtime";
import AddSeats from "./AddSeats";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("movie");

  return (
    <div className="container my-5">
      <h2 className="mb-4 fw-bold text-white">Admin Dashboard</h2>
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "movie" ? "active" : "text-dark"
            }`}
            onClick={() => setActiveTab("movie")}
          >
            Movie
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "theatre" ? "active" : "text-dark"
            }`}
            onClick={() => setActiveTab("theatre")}
          >
            Theatre
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "showtime" ? "active" : "text-dark"
            }`}
            onClick={() => setActiveTab("showtime")}
          >
            Showtime
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "seats" ? "active" : "text-dark"
            }`}
            onClick={() => setActiveTab("seats")}
          >
            Seats
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {activeTab === "movie" && <AddMovie />}
        {activeTab === "theatre" && <AddTheatre />}
        {activeTab === "showtime" && <AddShowtime />}
        {activeTab === "seats" && <AddSeats />}
      </div>
    </div>
  );
};

export default AdminDashboard;
