const About = () => {
  return (
    <div className="container my-5 text-light">
      <div
        className="py-5 px-4 rounded-3"
        style={{ background: "rgba(255,255,255,0.06)" }}
      >
        <div className="row align-items-center">
          <div className="col-md-7">
            <h1 className="display-5 fw-bold text-white">
              About Movie Ticket Booking
            </h1>
            <p className="lead mb-4">
              We make discovering, selecting, and booking movie tickets
              delightful and fast. Browse showtimes, pick perfect seats and
              complete your booking in a few clicks.
            </p>
            <p>
              Built with modern tools and best UX practices, our platform
              focuses on speed, reliability and an intuitive experience for
              movie lovers everywhere.
            </p>
            <a href="/contact" className="btn btn-outline-light mt-3">
              Contact Support
            </a>
          </div>
          <div className="col-md-5 text-center">
            <div
              className="p-3 rounded"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <svg
                width="140"
                height="140"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="24" height="24" rx="4" fill="#ffffff22" />
                <path
                  d="M4 7h16M4 12h9M4 17h12"
                  stroke="#fff"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-3 mb-0">
                Fast booking · Secure payments · 24/7 support
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-5 g-4">
        <div className="col-md-4">
          <div className="card h-100 bg-light text-dark shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Browse Movies</h5>
              <p className="card-text">
                Explore current and upcoming movies with showtimes and trailers.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 bg-light text-dark shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Choose Seats</h5>
              <p className="card-text">
                Interactive seat map helps you find the best seats in the house.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 bg-light text-dark shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Secure Checkout</h5>
              <p className="card-text">
                Multiple payment options and secure processing for peace of
                mind.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="my-5 text-center">
        <h4 className="mb-3">Ready to book your next movie?</h4>
        <a href="/browse" className="btn btn-light btn-lg">
          Browse Movies
        </a>
      </div>
    </div>
  );
};

export default About;
