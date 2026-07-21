import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CreatePost = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', excerpt: '', tags: '', status: 'published' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const modules = {
    toolbar: [
      [{ header: [1,2,3,4,5,6,false] }],
      ['bold','italic','underline','strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link','image'],
      ['clean']
    ]
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      toast.error('Title and content required');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    if (image) formData.append('featuredImage', image);

    try {
      await axios.post('http://localhost:5000/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` }
      });
      toast.success('Post created');
      navigate('/');
    } catch (error) {
      toast.error('Failed to create post');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', background: 'white', padding: '2rem', borderRadius: '8px' }}>
      <h1 style={{ marginBottom: '2rem' }}>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input type="text" className="form-input" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
        </div>
        <div className="form-group">
          <label className="form-label">Excerpt</label>
          <textarea className="form-input" rows="3" value={form.excerpt} onChange={(e) => setForm({...form, excerpt: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">Image</label>
          <input type="file" accept="image/*" onChange={handleImage} className="form-input" />
          {preview && <img src={preview} alt="preview" style={{ maxWidth: '200px', marginTop: '1rem' }} />}
        </div>
        <div className="form-group">
          <label className="form-label">Content</label>
          <ReactQuill theme="snow" value={form.content} onChange={(c) => setForm({...form, content: c})} modules={modules} />
        </div>
        <div className="form-group">
          <label className="form-label">Tags (comma separated)</label>
          <input type="text" className="form-input" value={form.tags} onChange={(e) => setForm({...form, tags: e.target.value})} />
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-input" value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePost;