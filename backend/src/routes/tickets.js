const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const TicketComment = require('../models/TicketComment');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const AuthController = require('../controllers/AuthController');

// GET /api/v1/tickets - Get all tickets with optional filters
router.get('/', authenticateToken, async (req, res) => {
  try {
    const filters = {};
    
    if (req.query.status) {
      filters.status = req.query.status;
    }
    
    if (req.query.priority) {
      filters.priority = req.query.priority;
    }
    
    if (req.query.assigned_to) {
      filters.assigned_to = req.query.assigned_to;
    }
    
    if (req.query.tracking_number) {
      filters.tracking_number = req.query.tracking_number;
    }

    const tickets = await Ticket.findAll(filters);
    res.json({ data: tickets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/tickets/:id - Get a specific ticket
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    
    // Also get comments for this ticket
    const comments = await TicketComment.findByTicketId(req.params.id);
    
    res.json({ 
      data: { 
        ticket, 
        comments 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/v1/tickets - Create a new ticket (for n8n integration)
router.post('/', async (req, res) => {
  try {
    // Note: This endpoint is meant for n8n integration, so it doesn't require authentication
    // Generate ticket UID if not provided
    if (!req.body.ticket_uid) {
      req.body.ticket_uid = AuthController.generateTicketUID();
    }
    
    const newTicket = await Ticket.create(req.body);
    res.status(201).json({ data: newTicket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/v1/tickets/:id - Update a ticket
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    // Restrict certain fields from being updated by agents
    const allowedUpdates = ['status', 'priority', 'assigned_to_user_id', 'description'];
    const updates = {};
    
    for (const [key, value] of Object.entries(req.body)) {
      if (allowedUpdates.includes(key)) {
        updates[key] = value;
      }
    }
    
    // Update the closed_at timestamp if status is changed to 'closed'
    if (req.body.status === 'closed') {
      updates.closed_at = new Date();
    }
    
    const updatedTicket = await Ticket.update(req.params.id, updates);
    
    if (!updatedTicket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    
    res.json({ data: updatedTicket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/v1/tickets/:id - Delete a ticket
router.delete('/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const deletedTicket = await Ticket.delete(req.params.id);
    
    if (!deletedTicket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    
    res.json({ message: 'Ticket deleted successfully', data: deletedTicket });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/v1/tickets/:id/comments - Add a comment to a ticket
router.post('/:id/comments', authenticateToken, async (req, res) => {
  try {
    const { comment_text, is_internal_note } = req.body;
    const { id: ticketId } = req.params;
    const userId = req.user.userId;
    
    const commentData = {
      ticket_id: parseInt(ticketId),
      user_id: userId,
      comment_text,
      is_internal_note
    };
    
    const newComment = await TicketComment.create(commentData);
    res.status(201).json({ data: newComment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;