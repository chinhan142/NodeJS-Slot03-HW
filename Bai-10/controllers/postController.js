const Post = require('../models/Post');
const Comment = require('../models/Comment');
const AppError = require('../utils/AppError');

const getPosts = (req, res, next) => {
  try {
    const posts = Post.getAll();
    res.status(200).json({ success: true, data: posts });
  } catch (err) {
    next(err);
  }
};

const getPostById = (req, res, next) => {
  try {
    const post = Post.findById(req.params.id);
    if (!post) {
      return next(new AppError('Không tìm thấy bài viết', 404));
    }
    const comments = Comment.findByPostId(req.params.id);
    res.status(200).json({ success: true, data: { ...post, comments } });
  } catch (err) {
    next(err);
  }
};

const createPost = (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return next(new AppError('Bắt buộc phải có title và content', 400));
    }

    let thumbnailUrl = null;
    if (req.file) {
      thumbnailUrl = `/uploads/${req.file.filename}`;
    }

    const newPost = Post.create({
      title,
      content,
      thumbnailUrl,
      authorId: req.user ? req.user.id : 1
    });

    res.status(201).json({ success: true, data: newPost });
  } catch (err) {
    next(err);
  }
};

const deletePost = (req, res, next) => {
  try {
    const postId = req.params.id;
    const post = Post.findById(postId);
    if (!post) {
      return next(new AppError('Không tìm thấy bài viết', 404));
    }

    // Xóa bài viết
    Post.deleteById(postId);

    // Xóa toàn bộ comment liên quan (mô phỏng ON DELETE CASCADE)
    const deletedCommentsCount = Comment.deleteByPostId(postId);

    res.status(200).json({
      success: true,
      message: `Đã xóa bài viết ID ${postId} và ${deletedCommentsCount} bình luận liên quan`
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  deletePost
};
