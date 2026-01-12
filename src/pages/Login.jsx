import React, { useState } from "react";
import { loginUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser(form);

      // Log the response to confirm its shape
      console.log("Login response:", data);

      // Handle both possible response formats:
      // 1. { token, user: { _id, ... } }
      // 2. { token, _id, ... }
      const userId = data?.user?._id || data?._id;

      if (!data?.token || !userId) {
        alert("Login failed: Invalid response from server");
        return;
      }

      // Save token and userId
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", userId);

      alert("Login successful!");
      navigate("/");
      window.location.reload(); // optional: refresh state after login
    } catch (err) {
      alert("Invalid credentials! Please try again.");
      console.error("❌ Login failed:", err);
    }
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h3 className="text-center mb-4 text-warning fw-bold">Login</h3>
        <form onSubmit={handleSubmit}>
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

          <button type="submit" className="btn btn-warning w-100 fw-semibold">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
