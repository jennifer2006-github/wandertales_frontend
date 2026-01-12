import React, { useState } from "react";
import { registerUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // reset error state
    try {
      const { data } = await registerUser(form);

      console.log("Signup response:", data);

      // If backend returns a user object, validate it
      const userId = data?.user?._id || data?._id;
      if (!userId) {
        setError("Signup failed: invalid response from server");
        return;
      }

      alert("Signup successful!");
      // Optionally auto-login:
      // localStorage.setItem("token", data.token);
      // localStorage.setItem("userId", userId);
      // navigate("/"); // go to home directly

      // Current flow: redirect to login
      navigate("/login");
    } catch (err) {
      console.error("❌ Signup error:", err);
      setError(err.response?.data?.error || "Signup failed! Please try again.");
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h3 className="text-center mb-4 text-success fw-bold">Sign Up</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {error && <div className="alert alert-danger mt-2">{error}</div>}

          <button type="submit" className="btn btn-success w-100 fw-semibold">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
