const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { authenticate } = require('../middlewares/auth');

router.get('/', commentController.getComments);
router.post('/', authenticate, commentController.createComment);

module.exports = router;
