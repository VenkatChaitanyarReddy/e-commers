import { useState } from "react";
import { useNavigate } from 'react-router-dom';

export const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
    mobile: '',
  });

  const [message, setMessage] = useState("");

  // Validation patterns
  const userNamePattern = /^[A-Z][a-z]{3,10}$/;
  const passwordPattern = /^[A-Za-z0-9]{4,10}$/;
  const emailPattern = /^[A-Za-z0-9+_]+@[A-Za-z0-9+%]+\.[A-Za-z]{2,}$/;
  const mobilePattern = /^[6-9][0-9]{9}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

const handleSubmit = (e) => {
  e.preventDefault();
  setMessage("");

  const { username, email, password, mobile } = form;

  // Safely parse stored data
  let existingData = [];
  try {
    const parsed = JSON.parse(localStorage.getItem("signupData"));
    if (Array.isArray(parsed)) {
      existingData = parsed;
    } else if (parsed) {
      // Convert single object (old data) into array
      existingData = [parsed];
    }
  } catch {
    existingData = [];
  }

  // Check if email already exists
  const userExists = existingData.some(user => user.email === email);
  if (userExists) {
    return setMessage("❌ User already exists! Please log in instead.");
  }

  // Validate fields
  if (!username || !password || !email || !mobile) {
    return setMessage("❌ Please fill all fields.");
  }

  if (!userNamePattern.test(username)) {
    return setMessage("❌ Invalid Username: Must start with uppercase letter, followed by 3-10 lowercase letters.");
  }

  if (!passwordPattern.test(password)) {
    return setMessage("❌ Invalid Password: Must contain a uppercase letter, followed by 4-8 alphanumeric characters.");
  }

  if (!emailPattern.test(email)) {
    return setMessage("❌ Invalid Email: Please enter a valid email address.");
  }

  if (!mobilePattern.test(mobile)) {
    return setMessage("❌ Invalid Mobile: Must be a 10-digit number starting with 6-9.");
  }

  // Add new user and save
  existingData.push(form);
  localStorage.setItem("signupData", JSON.stringify(existingData));

  setMessage("✅ Signup Successful! Redirecting...");
  setTimeout(() => navigate("/login"), 1500);
};


  const isSuccess = message.includes("Successful");

  return (
    <form className="px-2" onSubmit={handleSubmit}>
      {/* User Name */}
      <div className="form-outline mb-4 mt-4">
        <input
          type="text"
          className="form-control form-control-lg"
          name="username"
          value={form.username}
          onChange={handleChange}
        />
        <label className="form-label">User Name</label>
      </div>

      {/* Email */}
      <div className="form-outline mb-4">
        <input
          type="email"
          className="form-control form-control-lg"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <label className="form-label">Email Address</label>
      </div>

      {/* Password */}
      <div className="form-outline mb-4">
        <input
          type="password"
          className="form-control form-control-lg"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        <label className="form-label">Password</label>
      </div>

      {/* Mobile */}
      <div className="form-outline mb-4">
        <input
          type="tel"
          className="form-control form-control-lg"
          name="mobile"
          value={form.mobile}
          onChange={handleChange}
        />
        <label className="form-label">Mobile Number</label>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="btn btn-primary btn-lg w-100"
        style={{ borderRadius: "30px" }}
      >
        Sign Up
      </button>

      {/* Message */}
      {message && (
        <div className={`alert mt-2 p-2 ${isSuccess ? 'bg-success text-dark' : 'bg-danger text-light'}`}>
          {message}
        </div>
      )}
    </form>
  );
};
