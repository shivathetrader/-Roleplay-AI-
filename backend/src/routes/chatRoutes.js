const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');
const { chatLimiter } = require('../middleware/rateLimiter');

// All routes require authentication
router.use(auth);

router.post('/start', chatController.startChat);
router.post('/message', chatLimiter, chatController.sendMessage);
router.get('/', chatController.getAllChats);
router.get('/:chatId', chatController.getChat);
router.delete('/:chatId', chatController.deleteChat);

module.exports = router;
