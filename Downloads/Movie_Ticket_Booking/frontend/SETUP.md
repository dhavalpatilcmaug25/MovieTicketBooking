# Frontend Setup Instructions

## Quick Start

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the `frontend` directory with:
   ```
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## Important Notes

### API Endpoints
The frontend uses the following endpoints as specified:
- `/api/movies/add` - Add movie
- `/api/theatres/add` - Add theatre
- `/api/showtimes/add` - Add showtime
- `/api/seats/add` - Add seat
- `/api/bookings/create` - Create booking
- `/api/bookings/all` - Get all bookings (filtered by user on frontend)

**Note:** If your backend uses standard REST endpoints (e.g., `POST /api/movies` instead of `POST /api/movies/add`), you may need to either:
1. Add the `/add` routes to your backend controllers, OR
2. Update the API calls in `src/api/api.js` to use standard REST endpoints

### User Bookings
The frontend fetches all bookings from `/api/bookings/all` and filters them by the current user's ID on the client side. If your backend has a `/api/bookings/user/{id}` endpoint, you can update `src/pages/user/MyBookings.jsx` to use it directly.

### Authentication
- JWT tokens are stored in `localStorage`
- Tokens are automatically attached to API requests via Axios interceptors
- Protected routes require authentication
- Admin routes require ADMIN role

### Default Admin User
To test admin functionality, ensure you have a user with `role: 'ADMIN'` in your database. The login page has radio buttons to select User or Admin role.

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── api.js              # All API calls
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   └── AuthContext.jsx     # Auth state management
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Browse.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Payment.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AddMovie.jsx
│   │   │   ├── AddTheatre.jsx
│   │   │   ├── AddShowtime.jsx
│   │   │   └── AddSeats.jsx
│   │   └── user/
│   │       ├── UserDashboard.jsx
│   │       ├── Browse.jsx
│   │       └── MyBookings.jsx
│   ├── App.jsx                 # Main app with routing
│   └── main.jsx                # Entry point
├── package.json
├── vite.config.js
└── index.html
```

## Features Implemented

✅ User authentication (Login/Register) with JWT
✅ Admin dashboard with tabs for:
   - Add Movie
   - Add Theatre
   - Add Showtime
   - Add Seats
✅ User dashboard with:
   - Browse movies (with genre and city filters)
   - My Bookings
✅ Movie details page with booking flow
✅ Payment page (simulated)
✅ Protected routes
✅ Responsive Bootstrap design
✅ Error handling and loading states

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your Spring Boot backend has CORS configured to allow `http://localhost:5173`.

### API Connection Issues
- Verify your backend is running on `http://localhost:8080`
- Check the `VITE_API_BASE_URL` in your `.env` file
- Check browser console for detailed error messages

### Authentication Issues
- Ensure JWT tokens are being stored in localStorage
- Check that the backend is returning tokens in the expected format
- Verify the token is being sent in the Authorization header

