const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

router.post('/register', userController.register);
const loginLimiter = require('../middleware/rateLimit');
router.post('/login', loginLimiter, userController.login);
router.get('/profile', auth, userController.profile);

module.exports = router;
