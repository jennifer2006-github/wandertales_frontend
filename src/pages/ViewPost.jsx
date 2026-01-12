import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'

export default function ViewPost() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  useEffect(()=>{ fetchPost() }, [])

  const fetchPost = async ()=>{
    try {
      const res = await api.get(`/posts/${id}`)
      setPost(res.data)
    } catch (err) {
      console.error(err)
      alert('Could not load post')
    }
  }

  if (!post) return <div>Loading...</div>

  return (
    <div className="card">
      {post.imageUrl && <img src={post.imageUrl.startsWith('/') ? `http://localhost:5000${post.imageUrl}` : post.imageUrl} className="card-img-top" alt={post.title}/>}
      <div className="card-body">
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <p><strong>Location:</strong> {post.location}</p>
        <p><strong>Author:</strong> {post.author?.username || post.author?.email}</p>
      </div>
    </div>
  )
}
