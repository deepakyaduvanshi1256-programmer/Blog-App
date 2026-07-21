import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/posts/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('📦 Backend response:', response.data);
      
      // 🔥 IMPORTANT: Check actual field names
      const formattedPosts = response.data.map(post => ({
        ...post,
        // Make sure ID is accessible both ways
        id: post._id || post.id
      }));
      
      console.log('✅ Formatted posts:', formattedPosts);
      setPosts(formattedPosts);
    } catch (error) {
      console.error('❌ Error:', error);
      toast.error('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!postId) {
      toast.error('Invalid post ID');
      return;
    }

    if (!window.confirm('Delete this post?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setPosts(posts.filter(p => (p._id || p.id) !== postId));
      toast.success('Post deleted');
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>My Dashboard</h1>
        <Link to="/create-post" style={{ background: '#007bff', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '4px' }}>
          + New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p>No posts yet</p>
      ) : (
        posts.map((post, index) => {
          // 🔥 IMPORTANT: Get ID from either _id or id
          const postId = post._id || post.id;
          
          return (
            <div key={postId || index} style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0', borderRadius: '4px' }}>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <p><strong>Post ID:</strong> {postId}</p>
              <div>
                <Link 
                  to={`/edit-post/${postId}`} 
                  style={{ marginRight: '15px', color: '#007bff' }}
                >
                  Edit
                </Link>
                <button 
                  onClick={() => handleDelete(postId)}
                  style={{ color: '#dc3545', border: 'none', background: 'none', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Dashboard;