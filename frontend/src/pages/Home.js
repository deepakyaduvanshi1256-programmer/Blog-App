import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/posts');
      setPosts(response.data.posts || []);
    } catch (error) {
      toast.error('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="spinner"></div>;

  return (
    <div>
      <h1 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '2rem' }}>Latest Posts</h1>
      {posts.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No posts yet.</p>
      ) : (
        <div className="posts-grid">
          {posts.map(post => (
            <Link key={post._id} to={`/post/${post._id}`} className="post-card">
              {post.featuredImage && (
                <img src={`http://localhost:5000${post.featuredImage}`} alt={post.title} className="post-image" />
              )}
              <div className="post-content">
                <h2 className="post-title">{post.title}</h2>
                <p>{post.excerpt?.substring(0, 100)}...</p>
                <div className="post-meta">
                  By {post.author?.username} • {format(new Date(post.createdAt), 'MMM dd, yyyy')}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;