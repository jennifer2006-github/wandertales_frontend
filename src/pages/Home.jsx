import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts } from "../api";
import "./Home.css";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all posts
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getPosts();
      setPosts(res.data || []);
    } catch (err) {
      console.error("❌ Failed to load posts:", err);
      setError(err.response?.data?.message || "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔥 Update post after like/comment
  const updatePost = (updatedPost) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === updatedPost._id ? updatedPost : post
      )
    );
  };

  // 🔥 Remove post after delete
  const removePost = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.filter((post) => post._id !== postId)
    );
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section text-center p-5">
        <h1 className="fw-bold">Share Your Travel Adventures 🌍</h1>
        <p className="text-muted mt-2">
          WanderTales lets you share stories, photos, and experiences from your
          journeys around the world.
        </p>
        <Link to="/create" className="btn btn-primary mt-3">
          + Create Post
        </Link>
      </div>

      {/* Posts Section */}
      <div className="container mt-5">
        <h2 className="mb-4">Latest Travel Posts</h2>

        {loading && (
          <p className="text-center text-secondary">Loading posts...</p>
        )}

        {error && (
          <div className="alert alert-danger text-center">{error}</div>
        )}

        {!loading && !error && posts.length === 0 && (
          <p className="text-center text-muted">
            No posts yet. Be the first to share your journey!
          </p>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="row">
            {posts.map((post) => (
              <div key={post._id} className="col-md-6 col-lg-4 mb-4">
                <PostCard
                  post={post}
                  onUpdate={updatePost}
                  onDelete={removePost}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
