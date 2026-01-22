import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ==================== AUTHENTICATION ====================
export const register = (userData) => {
  return api.post("/auth/register", userData);
};

export const login = (credentials) => {
  return api.post("/auth/login", credentials);
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};

// ==================== MOVIES ====================
export const getAllMovies = () => {
  return api.get("/movies");
};

export const getMovieById = (id) => {
  return api.get(`/movies/${id}`);
};

export const addMovie = (movieData) => {
  // Backend uses standard REST: POST /api/movies
  return api.post("/movies", movieData);
};

export const updateMovie = (id, movieData) => {
  return api.put(`/movies/${id}`, movieData);
};

export const deleteMovie = (id) => {
  return api.delete(`/movies/${id}`);
};

// ==================== THEATRES ====================
export const getAllTheatres = () => {
  return api.get("/theatres");
};

export const getTheatreById = (id) => {
  return api.get(`/theatres/${id}`);
};

export const addTheatre = (theatreData) => {
  // Backend uses standard REST: POST /api/theatres
  return api.post("/theatres", theatreData);
};

export const updateTheatre = (id, theatreData) => {
  return api.put(`/theatres/${id}`, theatreData);
};

export const deleteTheatre = (id) => {
  return api.delete(`/theatres/${id}`);
};

// ==================== SHOWTIMES ====================
export const getAllShowtimes = () => {
  return api.get("/showtimes");
};

export const getShowtimeById = (id) => {
  return api.get(`/showtimes/${id}`);
};

export const addShowtime = (showtimeData) => {
  // Backend uses standard REST: POST /api/showtimes
  return api.post("/showtimes", showtimeData);
};

// ==================== SEATS ====================
export const getAllSeats = () => {
  return api.get("/seats");
};

export const getSeatById = (id) => {
  return api.get(`/seats/${id}`);
};

export const addSeat = (seatData) => {
  // Backend uses standard REST: POST /api/seats
  return api.post("/seats", seatData);
};

// ==================== BOOKINGS ====================
export const createBooking = (bookingData) => {
  return api.post("/bookings/create", bookingData);
};

export const getBookingById = (id) => {
  return api.get(`/bookings/${id}`);
};

export const getAllBookings = () => {
  return api.get("/bookings/all");
};

export const cancelBooking = (id) => {
  return api.put(`/bookings/cancel/${id}`);
};

export default api;
