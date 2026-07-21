const Post = require('../models/Post');

// Create Post
exports.createPost = async (req, res) => {
  try {
    const { title, content, excerpt, tags, status } = req.body;
    const featuredImage = req.file ? `/uploads/${req.file.filename}` : null;

    const post = new Post({
      title,
      content,
      excerpt,
      featuredImage,
      author: req.userId,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      status
    });

    await post.save();
    await post.populate('author', 'username');
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: 'published' })
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json({ posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Post - FIXED WITH DEBUG
exports.getPost = async (req, res) => {
  try {
    const postId = req.params.id;
    console.log('🔍 BACKEND: Getting post ID:', postId);
    
    if (!postId || postId === 'undefined' || postId === 'null') {
      console.log('❌ BACKEND: Invalid post ID');
      return res.status(400).json({ message: 'Invalid post ID' });
    }

    const post = await Post.findById(postId).populate('author', 'username');
    
    if (!post) {
      console.log('❌ BACKEND: Post not found');
      return res.status(404).json({ message: 'Post not found' });
    }
    
    post.views += 1;
    await post.save();
    
    console.log('✅ BACKEND: Post found:', post.title);
    res.json(post);
  } catch (error) {
    console.error('❌ BACKEND: Get post error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Update Post - FIXED
exports.updatePost = async (req, res) => {
  try {
    const postId = req.params.id;
    console.log('🔍 BACKEND: Updating post:', postId);
    
    if (!postId || postId === 'undefined' || postId === 'null') {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    
    const post = await Post.findById(postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, content, excerpt, tags, status } = req.body;
    
    if (title) post.title = title;
    if (content) post.content = content;
    if (excerpt) post.excerpt = excerpt;
    if (tags) post.tags = tags.split(',').map(tag => tag.trim());
    if (status) post.status = status;
    if (req.file) post.featuredImage = `/uploads/${req.file.filename}`;

    post.updatedAt = Date.now();
    await post.save();
    await post.populate('author', 'username');
    
    console.log('✅ BACKEND: Post updated successfully');
    res.json(post);
  } catch (error) {
    console.error('❌ BACKEND: Update error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Delete Post - FIXED
exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    console.log('🔍 BACKEND: Deleting post:', postId);
    
    if (!postId || postId === 'undefined' || postId === 'null') {
      return res.status(400).json({ message: 'Invalid post ID' });
    }
    
    const post = await Post.findById(postId);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Post.findByIdAndDelete(postId);
    console.log('✅ BACKEND: Post deleted successfully');
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('❌ BACKEND: Delete error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Get User Posts
exports.getUserPosts = async (req, res) => {
  try {
    console.log('🔍 BACKEND: Getting posts for user:', req.userId);
    
    const posts = await Post.find({ author: req.userId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });
      
    console.log(`✅ BACKEND: Found ${posts.length} posts`);
    res.json(posts);
  } catch (error) {
    console.error('❌ BACKEND: Get user posts error:', error);
    res.status(500).json({ message: error.message });
  }
};