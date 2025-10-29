const express = require('express');
const router = express.Router();
const BroadcastLog = require('../models/BroadcastLog');
const { authenticateToken } = require('../middleware/auth');

// GET /api/v1/broadcasts - Get all broadcast logs with optional filters
router.get('/', authenticateToken, async (req, res) => {
  try {
    const filters = {};
    
    if (req.query.status) {
      filters.status = req.query.status;
    }
    
    if (req.query.tracking_number) {
      filters.tracking_number = req.query.tracking_number;
    }
    
    if (req.query.consignee_phone) {
      filters.consignee_phone = req.query.consignee_phone;
    }

    const logs = await BroadcastLog.findAll(filters);
    res.json({ data: logs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/broadcasts/:id - Get a specific broadcast log
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const log = await BroadcastLog.findById(req.params.id);
    
    if (!log) {
      return res.status(404).json({ error: 'Broadcast log not found' });
    }
    
    res.json({ data: log });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/v1/broadcasts - Create a new broadcast log (for n8n integration)
router.post('/', async (req, res) => {
  try {
    // Note: This endpoint is meant for n8n integration, so it doesn't require authentication
    const newLog = await BroadcastLog.create(req.body);
    res.status(201).json({ data: newLog });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/v1/broadcasts/:id - Update a broadcast log
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const updatedLog = await BroadcastLog.update(req.params.id, req.body);
    
    if (!updatedLog) {
      return res.status(404).json({ error: 'Broadcast log not found' });
    }
    
    res.json({ data: updatedLog });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/v1/broadcasts/:id - Delete a broadcast log
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const deletedLog = await BroadcastLog.delete(req.params.id);
    
    if (!deletedLog) {
      return res.status(404).json({ error: 'Broadcast log not found' });
    }
    
    res.json({ message: 'Broadcast log deleted successfully', data: deletedLog });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;