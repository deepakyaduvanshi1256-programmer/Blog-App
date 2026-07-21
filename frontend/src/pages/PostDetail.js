import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
      setPost(res.data);
    } catch (error) {
      toast.error('Post not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete post?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Post deleted');
      navigate('/');
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <div className="spinner"></div>;
  if (!post) return null;

  const isAuthor = user && (user.id === post.author?._id);

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', background: 'white', padding: '2rem', borderRadius: '8px' }}>
      {post.featuredImage && (
        <img src={`http://localhost:5000${post.featuredImage}`} alt={post.title} style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '2rem' }} />
      )}
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{post.title}</h1>
      <div style={{ color: '#6b7280', marginBottom: '2rem' }}>
        By {post.author?.username} • {format(new Date(post.createdAt), 'MMMM dd, yyyy')} • {post.views || 0} views
      </div>
      <div dangerouslySetInnerHTML={{ __html: post.content }} style={{ lineHeight: '1.8' }} />
      {isAuthor && (
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Link to={`/edit-post/${post._id}`} className="btn btn-primary">Edit</Link>
          <button onClick={handleDelete} className="btn btn-danger">Delete</button>
        </div>
      )}
    </div>
  );
};

export default PostDetail;