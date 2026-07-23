const express = require('express');
const router = express.Router();
const { login, getMe, seedAdmin } = require('../controllers/authController');
const protectRoute = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/me', protectRoute, getMe);
router.post('/seed', seedAdmin);

module.exports = router;
