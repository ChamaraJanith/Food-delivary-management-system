const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats,
  updatePassword,
  getMe,
  updateMe,
  deleteMe,
  makeAdmin,
  toggleFavoriteProduct
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes (if any)
// Temporary route for testing - make user admin
router.put('/:id/make-admin', makeAdmin);

// Protected routes (authenticated users)
router.use(protect);

// User's own profile management (non-admin)
router.get('/me', getMe);
router.put('/me', updateMe);
router.delete('/me', deleteMe);
router.put('/me/password', updatePassword);
router.put('/toggle-favorite/:productId', toggleFavoriteProduct);

// Admin-only routes
router.use(admin);

router.route('/')
  .get(getUsers);

router.route('/stats')
  .get(getUserStats);

router.route('/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

module.exports = router;