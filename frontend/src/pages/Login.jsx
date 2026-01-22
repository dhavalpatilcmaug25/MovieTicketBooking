import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { login } from "../api/api";
import { useAuth } from "../context/AuthContext";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  role: Yup.string().required("Please select a role"),
});

const Login = () => {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login: setAuth } = useAuth();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      role: "USER",
    },
    validationSchema,
    onSubmit: async (values) => {
      setError("");
      setLoading(true);

      try {
        const response = await login({
          email: values.email,
          password: values.password,
        });

        const { token, userId, name, email, role } = response.data;

        // Check if the role matches
        if (values.role === "ADMIN" && role !== "ADMIN") {
          setError("You are not authorized as Admin");
          setLoading(false);
          return;
        }

        // Store user data and token
        setAuth(
          {
            userId,
            name,
            email,
            role,
          },
          token
        );

        // Redirect based on role
        if (role === "ADMIN") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Login failed. Please check your credentials."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div
      className="container-fluid"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center" }}
    >
      <div className="row w-100 g-0">
        <div
          className="col-lg-6 d-flex align-items-center justify-content-center p-5"
          style={{ backgroundColor: "#3838385b", borderRadius: "10px" }}
        >
          <div className="w-100" style={{ maxWidth: "450px" }}>
            <h2 className="text-center mb-4 fw-bold" style={{ color: "#333" }}>
              Login
            </h2>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            <form onSubmit={formik.handleSubmit}>
              <div className="mb-3">
                <label
                  htmlFor="email"
                  placeholder="Enter your email"
                  className="form-label"
                >
                  Email
                </label>
                <input
                  type="email"
                  className={`form-control ${
                    formik.touched.email && formik.errors.email
                      ? "is-invalid"
                      : ""
                  }`}
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="invalid-feedback d-block">
                    {formik.errors.email}
                  </div>
                )}
              </div>
              <div className="mb-3">
                <label
                  htmlFor="password"
                  placeholder="Enter your password"
                  className="form-label"
                >
                  Password
                </label>
                <input
                  type="password"
                  className={`form-control ${
                    formik.touched.password && formik.errors.password
                      ? "is-invalid"
                      : ""
                  }`}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password && (
                  <div className="invalid-feedback d-block">
                    {formik.errors.password}
                  </div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label">Login As</label>
                <div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="role"
                      id="roleUser"
                      value="USER"
                      checked={formik.values.role === "USER"}
                      onChange={formik.handleChange}
                    />
                    <label className="form-check-label" htmlFor="roleUser">
                      User
                    </label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="role"
                      id="roleAdmin"
                      value="ADMIN"
                      checked={formik.values.role === "ADMIN"}
                      onChange={formik.handleChange}
                    />
                    <label className="form-check-label" htmlFor="roleAdmin">
                      Admin
                    </label>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading || !formik.isValid}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
        <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center p-5">
          <img
            src="https://static.vecteezy.com/system/resources/previews/005/879/539/non_2x/cloud-computing-modern-flat-concept-for-web-banner-design-man-enters-password-and-login-to-access-cloud-storage-for-uploading-and-processing-files-illustration-with-isolated-people-scene-free-vector.jpg"
            alt="Movie tickets"
            style={{
              maxWidth: "100%",
              height: "auto",
              maxHeight: "500px",
              borderRadius: "10px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
