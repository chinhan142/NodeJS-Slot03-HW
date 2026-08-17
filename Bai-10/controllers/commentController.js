const Comment = require('../models/Comment');
const Post = require('../models/Post');
const AppError = require('../utils/AppError');

const createComment = (req, res, next) => {
  try {
    const { postId, content } = req.body;

    if (!postId || !content) {
      return next(new AppError('Thiếu trường postId hoặc content', 400));
    }

    const post = Post.findById(postId);
    if (!post) {
      return next(new AppError('Bài viết không tồn tại', 404));
    }

    const newComment = Comment.create({
      postId,
      content,
      userId: req.user ? req.user.id : 1
    });

    res.status(201).json({ success: true, data: newComment });
  } catch (err) {
    next(err);
  }
};

const getComments = (req, res, next) => {
  try {
    const { postId } = req.query;
    if (postId) {
      const comments = Comment.findByPostId(postId);
      return res.status(200).json({ success: true, data: comments });
    }
    const comments = Comment.getAll();
    res.status(200).json({ success: true, data: comments });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createComment,
  getComments
};
