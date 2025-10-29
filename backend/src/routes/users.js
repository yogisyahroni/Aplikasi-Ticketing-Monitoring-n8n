const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const { hashPassword } = require('../utils/password');

// GET /api/v1/users - Get all users (admin only)
router.get('/', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({ data: users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/users/:id - Get a specific user
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    // Users can view their own profile or admins can view any user
    if (req.user.userId !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Don't return password hash
    const { password_hash, ...userWithoutPassword } = user;
    
    res.json({ data: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/v1/users - Create a new user (admin only)
router.post('/', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const { full_name, email, password, role } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    
    // Hash the password
    const hashedPassword = await hashPassword(password);
    
    const userData = {
      full_name,
      email,
      password: hashedPassword,
      role: role || 'agent' // Default to agent role if not specified
    };
    
    const user = await User.create(userData);
    
    // Don't return password hash
    const { password_hash, ...userWithoutPassword } = user;
    
    res.status(201).json({ 
      message: 'User created successfully', 
      data: userWithoutPassword 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/v1/users/:id - Update a user (admin only or self-update for non-role changes)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    // Check permissions
    const isSelfUpdate = req.user.userId === req.params.id;
    const isAdmin = req.user.role === 'admin';
    
    if (!isSelfUpdate && !isAdmin) {
      return res.status(403).json({ error: 'Access denied' });
    }
    
    // Prepare update data
    const updateData = {};
    
    // Allow users to update their own profile info
    if (req.body.full_name) updateData.full_name = req.body.full_name;
    if (req.body.email) updateData.email = req.body.email;
    
    // Only admins can update role
    if (isAdmin && req.body.role) {
      if (!['agent', 'admin'].includes(req.body.role)) {
        return res.status(400).json({ error: 'Invalid role specified' });
      }
      updateData.role = req.body.role;
    }
    
    // Only admins can update password for other users, but users can update their own
    if (req.body.password) {
      if (isAdmin || isSelfUpdate) {
        updateData.password_hash = await hashPassword(req.body.password);
      } else {
        return res.status(403).json({ error: 'Access denied' });
      }
    }
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }
    
    const updatedUser = await User.update(req.params.id, updateData);
    
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Don't return password hash
    const { password_hash, ...userWithoutPassword } = updatedUser;
    
    res.json({ 
      message: 'User updated successfully', 
      data: userWithoutPassword 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/v1/users/:id - Delete a user (admin only)
router.delete('/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const deletedUser = await User.delete(req.params.id);
    
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ message: 'User deleted successfully', data: deletedUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;