const express = require('express');
const router = express.Router();
const {
  getPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
} = require('../controllers/contentController');
const protectRoute = require('../middleware/authMiddleware');

// Public routes for public frontend website integration
router.get('/pages', getPages);
router.get('/pages/:slug', getPageBySlug);

// Protected routes for CMS admin management
router.post('/pages', protectRoute, createPage);
router.put('/pages/:id', protectRoute, updatePage);
router.delete('/pages/:id', protectRoute, deletePage);

module.exports = router;
