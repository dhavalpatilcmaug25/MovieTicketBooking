import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div className="hero-section py-5">
        <div className="container text-center text-dark">
          <h1 className="display-4 mb-4 fw-bold text-white">
            Welcome to Movie Booking
          </h1>
          <p className="lead mb-4">Book your favorite movies with ease!</p>
          <Link to="/browse" className="btn btn-primary btn-lg">
            Browse Movies
          </Link>
        </div>
      </div>

      <div className="container my-5">
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0 overflow-hidden">
              <img
                src="https://static.vecteezy.com/system/resources/previews/067/806/476/non_2x/tiny-people-visiting-movie-theatre-couple-wearing-3d-glasses-watching-movie-with-huge-bucket-of-popcorn-and-soda-drink-cartoon-illustration-vector.jpg"
                className="card-img-top"
                alt="Latest Movies"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Latest Movies</h5>
                <p className="card-text">
                  Discover the latest blockbusters and trending movies in
                  theaters near you.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0 overflow-hidden">
              <img
                src="https://static.vecteezy.com/system/resources/previews/011/736/608/non_2x/ticket-travel-online-booking-service-app-on-smartphone-template-hand-drawn-cartoon-flat-illustration-for-trip-planning-vector.jpg"
                className="card-img-top"
                alt="Easy Booking"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Easy Booking</h5>
                <p className="card-text">
                  Book your tickets in just a few clicks. Select your preferred
                  seats and showtimes.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm border-0 overflow-hidden">
              <img
                src="https://static.vecteezy.com/system/resources/previews/009/260/894/non_2x/location-map-3d-pins-navigator-checking-points-gps-illustration-vector.jpg"
                className="card-img-top"
                alt="Multiple Locations"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title"> Multiple Locations</h5>
                <p className="card-text">
                  Find theaters in your city and book tickets for the best movie
                  experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
