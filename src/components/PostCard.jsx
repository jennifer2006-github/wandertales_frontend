import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const PostCard = ({ post, onUpdate, onDelete }) => {
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);
  const token = localStorage.getItem("token");

  /* LIKE / UNLIKE POST */
  const handleLike = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update post in parent component
      onUpdate(res.data);
    } catch (err) {
      console.error("Failed to like post:", err);
    }
  };

  /* DELETE POST */
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Remove post from parent component
      onDelete(post._id);
    } catch (err) {
      console.error("Failed to delete post:", err);
    }
  };

  /* ADD COMMENT */
  const handleComment = async () => {
    if (!comment.trim()) return;

    try {
      const res = await axios.post(
        `http://localhost:5000/api/posts/${post._id}/comment`,
        { text: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update post in parent component
      onUpdate(res.data);
      setComment("");
    } catch (err) {
      console.error("Failed to add comment:", err);
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      {/* POST IMAGE */}
      {post.imageUrl && (
        <img
          src={`http://localhost:5000${post.imageUrl}`}
          alt="Post"
          className="card-img-top"
          style={{ height: "280px", objectFit: "cover" }}
        />
      )}

      <div className="card-body">
        {/* POST AUTHOR */}
        <p className="text-muted small mb-1">
          <Link
            to={`/profile/${post.user?._id}`}
            className="fw-bold text-decoration-none"
          >
            {post.user?.username || "User"}
          </Link>{" "}
          | 📍 {post.location || "Unknown"} | 🗓{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>

        <h5 className="fw-bold">{post.title}</h5>
        <p className="text-secondary">{post.description}</p>

        {/* LIKE & DELETE */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleLike}
          >
            ❤️ Like ({post.likes?.length || 0})
          </button>

          <button
            className="btn btn-outline-dark btn-sm"
            onClick={handleDelete}
          >
            🗑 Delete
          </button>
        </div>

        {/* COMMENTS TOGGLE */}
        <button
          className="btn btn-link p-0 text-decoration-none"
          onClick={() => setShowComments(!showComments)}
        >
          {showComments
            ? "Hide Comments"
            : `View Comments (${post.comments?.length || 0})`}
        </button>

        {/* COMMENTS SECTION */}
        {showComments && (
          <div className="mt-3">
            {post.comments?.length > 0 ? (
              post.comments.map((c, i) => (
                <div
                  key={i}
                  className="border rounded p-2 mb-2 bg-light"
                >
                  <strong>
                    <Link
                      to={`/profile/${c.user?._id}`}
                      className="text-decoration-none"
                    >
                      {c.user?.username || "User"}
                    </Link>
                  </strong>
                  : {c.text}
                </div>
              ))
            ) : (
              <p className="text-muted small">No comments yet.</p>
            )}

            <div className="input-group mt-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="form-control"
              />
              <button className="btn btn-primary" onClick={handleComment}>
                Post
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
