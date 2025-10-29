const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');

// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

// Protected routes
router.get('/profile', (req, res) => {
  // This route is protected by authentication middleware in the main server file
  AuthController.getProfile(req, res);
});

module.exports = router;