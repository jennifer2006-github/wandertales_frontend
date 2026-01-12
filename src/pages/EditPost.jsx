import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updatePost, getPosts } from "../api";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    const fetchPost = async () => {
      const { data } = await getPosts();
      const post = data.find((p) => p._id === id);
      if (post) setForm({ title: post.title, content: post.content });
    };
    fetchPost();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updatePost(id, form);
      alert("Post updated successfully!");
      navigate("/");
    } catch (err) {
      alert("Failed to update post");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleUpdate}>
      <h2>Edit Post</h2>
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Content"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      <button type="submit">Update</button>
    </form>
  );
};

export default EditPost;
