const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { authenticate, authorize } = require('../middlewares/auth');
const { handleThumbnailUpload } = require('../middlewares/upload');

router.get('/', postController.getPosts);
router.get('/:id', postController.getPostById);
router.post('/', authenticate, handleThumbnailUpload, postController.createPost);
router.delete('/:id', authenticate, authorize('admin'), postController.deletePost);

module.exports = router;
