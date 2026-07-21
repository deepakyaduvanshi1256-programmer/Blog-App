const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { auth } = require('../middleware/auth');
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  getUserPosts
} = require('../controllers/postController');

// Public routes
router.get('/', getPosts);
router.get('/user', auth, getUserPosts);
router.get('/:id', getPost);

// Protected routes (require authentication)
router.post('/', auth, upload.single('featuredImage'), createPost);
router.put('/:id', auth, upload.single('featuredImage'), updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;