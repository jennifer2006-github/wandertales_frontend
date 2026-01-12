import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      setLoading(true);
      setError("");
      const res = await axios.get("http://localhost:5000/api/posts/user", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(res.data || []);
    } catch (err) {
      console.error("❌ Failed to fetch posts:", err);
      setError(err.response?.data?.message || "Server error while fetching posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold text-dark">Your Travel Posts ✈️</h3>
        <Link to="/create" className="btn btn-success fw-semibold">
          + Create Post
        </Link>
      </div>

      {loading && <p className="text-center text-secondary">Loading your posts...</p>}

      {error && (
        <div className="alert alert-danger text-center" role="alert">
          ⚠️ {error}
        </div>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-center text-muted">
          You haven’t created any posts yet. Click “Create Post” to start sharing your adventures!
        </p>
      )}

      {!loading && !error && posts.length > 0 && (
        <div className="row">
          {posts.map((post) => (
            <div key={post._id} className="col-md-6 col-lg-4 mb-4">
              <PostCard post={post} refreshPosts={fetchPosts} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
