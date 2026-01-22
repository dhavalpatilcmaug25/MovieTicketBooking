# Movie Ticket Booking Frontend

React.js frontend for the Movie Ticket Booking System built with Vite, React Router DOM, and Bootstrap.

## Features

- User authentication (Login/Register) with JWT tokens
- Admin dashboard for managing movies, theatres, showtimes, and seats
- User dashboard for browsing movies and viewing bookings
- Movie browsing with genre and city filters
- Booking system with payment simulation
- Responsive design with Bootstrap

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the frontend directory:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

3. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:5173`

## Project Structure

```
src/
├── api/
│   └── api.js              # Axios API service
├── components/
│   ├── Navbar.jsx          # Navigation bar
│   ├── Footer.jsx          # Footer component
│   └── ProtectedRoute.jsx  # Route protection component
├── context/
│   └── AuthContext.jsx     # Authentication context
├── pages/
│   ├── Home.jsx            # Home page
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── About.jsx           # About page
│   ├── Contact.jsx         # Contact page
│   ├── Browse.jsx          # Browse movies page
│   ├── MovieDetails.jsx    # Movie details page
│   ├── Payment.jsx         # Payment page
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── AddMovie.jsx
│   │   ├── AddTheatre.jsx
│   │   ├── AddShowtime.jsx
│   │   └── AddSeats.jsx
│   └── user/
│       ├── UserDashboard.jsx
│       ├── Browse.jsx
│       └── MyBookings.jsx
├── App.jsx                 # Main app component with routing
└── main.jsx                # Entry point
```

## API Integration

All API calls are centralized in `src/api/api.js`. The Axios instance is configured to:
- Automatically add JWT tokens to requests
- Handle authentication errors
- Use the base URL from environment variables

## Authentication

- JWT tokens are stored in localStorage
- Protected routes require authentication
- Admin routes require ADMIN role
- Token is automatically attached to API requests

## Build

To build for production:
```bash
npm run build
```

The built files will be in the `dist` directory.

