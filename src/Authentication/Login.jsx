import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const storedData = JSON.parse(localStorage.getItem("signupData")) || [];

    if (!storedData) {
      return setMessage("❌ No account found! Please sign up first.");
    }


    if (form.email === storedData.email && form.password === storedData.password) {
      setMessage("✅ Login Successful! Redirecting...");
      setTimeout(() => {
        navigate("/home");
      }, 1500);
    } else {
      setMessage("❌ Invalid Email or Password!");
    }
  };

  const isSuccess = message.includes("Successful");

  return (
    <form className="px-2" onSubmit={handleSubmit}>
      {/* Email */}
      <div className="form-outline mb-4 mt-4">
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="form-control form-control-lg"
        />
        <label className="form-label">Email Address</label>
      </div>

      {/* Password */}
      <div className="form-outline mb-4">
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="form-control form-control-lg"
        />
        <label className="form-label">Password</label>
      </div>

      {/* Remember + Forgot Password */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="rememberMe" />
          <label className="form-check-label" htmlFor="rememberMe">
            Remember me
          </label>
        </div>
        <a href="#!" className="text-decoration-none">
          Forgot password?
        </a>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary btn-lg w-100"
        style={{ borderRadius: "30px" }}
      >
        Sign In
      </button>

      {/* Message */}
      {message && (
        <div className={`alert mt-3 p-2 ${isSuccess ? 'bg-success text-dark text-center' : 'bg-danger text-light text-center'}`}>
          {message}
        </div>
      )}
    </form>
  );
};
