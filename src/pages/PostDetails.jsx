import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
      setPost(res.data);
    } catch {
      alert("Failed to load post");
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const addComment = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Login first");
    if (!comment.trim()) return alert("Comment cannot be empty");
    try {
      await axios.post(
        `http://localhost:5000/api/posts/${id}/comment`,
        { text: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComment("");
      fetchPost(); // Refresh comments
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add comment");
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      {post.image && <img src={`http://localhost:5000${post.image}`} width="300" />}
      <p>Location: {post.location}</p>

      <h3>Comments ({post.comments?.length || 0})</h3>
      {post.comments?.map((c) => (
        <p key={c._id}>
          💬 <strong>{c.author || "Anonymous"}:</strong> {c.text}
        </p>
      ))}

      <textarea
        placeholder="Add a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{ width: "100%", height: "60px" }}
      />
      <button className="btn btn-primary mt-2" onClick={addComment}>
        Add Comment
      </button>
    </div>
  );
}
