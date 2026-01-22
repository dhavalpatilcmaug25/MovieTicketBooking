import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact form (demo) submitted:", form);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="container my-5">
      <div className="row g-4">
        <div className="col-lg-6">
          <h2 className="fw-bold text-white">Contact Us</h2>
          <p className="lead">
            We're here to help — get in touch with the Movie Booking team.
          </p>

          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Head Office</h5>
              <p className="mb-1">
                <strong>Address:</strong> kharghar, Navi Mumbai, Maharashtra
              </p>
              <p className="mb-1">
                <strong>Phone:</strong> +91 98765 43210
              </p>
              <p className="mb-0">
                <strong>Email:</strong>{" "}
                <a href="mailto:support@moviebooking.com">
                  support@moviebooking.com
                </a>
              </p>
            </div>
          </div>

          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Customer Support</h5>
              <p className="mb-1">
                <strong>Hours:</strong>
              </p>
              <ul className="mb-0">
                <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
                <li>Sat: 10:00 AM - 4:00 PM</li>
                <li>Sun: Closed</li>
              </ul>
              <p className="mt-2 mb-0">
                For urgent issues please call the phone number above.
              </p>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <h3 className="fw-bold text-white">Send us a message</h3>
          {sent && (
            <div className="alert alert-success" role="alert">
              Thank you — your message was sent (demo).
            </div>
          )}

          <form onSubmit={handleSubmit} className="mb-4">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="subject" className="form-label">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                className="form-control"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Our Location</h5>
              <p className="mb-2">
                We are located in kharghar, Navi Mumbai. Below is our location
                on the map.
              </p>
              <iframe
                title="Movie Booking Location Map"
                width="100%"
                height="300"
                frameBorder="0"
                style={{ border: 0, borderRadius: "8px" }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.7661647324184!2d73.0392176!3d19.0176997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1f0f0f0f0f1%3A0x0!2sKharghar%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1701604800000"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
