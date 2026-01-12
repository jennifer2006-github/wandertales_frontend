import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      try {
        const { data } = await axios.get(`http://localhost:5000/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId, token]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!user) return <p className="text-center mt-5">User not found</p>;

  return (
    <div className="container mt-5">
      
      <h3>My Posts</h3>
      {user.posts?.length === 0 && <p>No posts yet.</p>}
      <div className="row">
        {user.posts?.map((post) => (
          <div key={post._id} className="col-md-6 col-lg-4 mb-4">
            <PostCard post={post} onUpdate={() => {}} onDelete={() => {}} />
          </div>
        ))}
      </div>
    </div>
  );
}
