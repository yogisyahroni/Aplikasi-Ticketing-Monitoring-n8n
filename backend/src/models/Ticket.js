const db = require('../utils/db');

// Get the WebSocket service instance
let webSocketService;
try {
  // This will work when server.js is loaded first
  webSocketService = require('../server').webSocketService;
} catch (e) {
  // If the server is not loaded yet, we'll set it later
  webSocketService = null;
}

// Ticket model
class Ticket {
  static setWebSocketService(service) {
    webSocketService = service;
  }
  
  static async create(ticketData) {
    const {
      ticket_uid,
      tracking_number,
      customer_phone,
      subject,
      description,
      priority,
      assigned_to_user_id
    } = ticketData;
    
    const query = `
      INSERT INTO tickets (ticket_uid, tracking_number, customer_phone, subject, description, priority, assigned_to_user_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    
    const result = await db.query(query, [
      ticket_uid, 
      tracking_number, 
      customer_phone, 
      subject, 
      description, 
      priority, 
      assigned_to_user_id
    ]);
    
    const newTicket = result.rows[0];
    
    // Broadcast new ticket to WebSocket clients if service is available
    if (webSocketService) {
      webSocketService.broadcastNewTicket(newTicket);
    }
    
    return newTicket;
  }

  static async findById(id) {
    const query = `
      SELECT t.*, u.full_name as assigned_to_name 
      FROM tickets t
      LEFT JOIN users u ON t.assigned_to_user_id = u.id
      WHERE t.id = $1
    `;
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = `
      SELECT t.*, u.full_name as assigned_to_name 
      FROM tickets t
      LEFT JOIN users u ON t.assigned_to_user_id = u.id
    `;
    const params = [];
    const conditions = [];

    if (filters.status) {
      conditions.push(`t.status = $${params.length + 1}`);
      params.push(filters.status);
    }

    if (filters.priority) {
      conditions.push(`t.priority = $${params.length + 1}`);
      params.push(filters.priority);
    }

    if (filters.assigned_to) {
      conditions.push(`t.assigned_to_user_id = $${params.length + 1}`);
      params.push(filters.assigned_to);
    }

    if (filters.tracking_number) {
      conditions.push(`t.tracking_number = $${params.length + 1}`);
      params.push(filters.tracking_number);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY t.created_at DESC';

    const result = await db.query(query, params);
    return result.rows;
  }

  static async update(id, updateData) {
    const fields = [];
    const values = [];
    let paramIndex = 1;

    for (const [key, value] of Object.entries(updateData)) {
      if (key !== 'id') {
        fields.push(`${key} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    const query = `UPDATE tickets SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    const result = await db.query(query, values);
    const updatedTicket = result.rows[0];
    
    // Broadcast ticket update to WebSocket clients if service is available
    if (webSocketService && updatedTicket) {
      webSocketService.broadcastTicketUpdate(updatedTicket);
    }
    
    return updatedTicket;
  }

  static async delete(id) {
    const query = 'DELETE FROM tickets WHERE id = $1 RETURNING *';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async getDashboardStats() {
    // Get stats for dashboard
    const query = `
      SELECT 
        (SELECT COUNT(*) FROM tickets WHERE status = 'open') as open_tickets,
        (SELECT COUNT(*) FROM tickets WHERE status = 'closed' AND DATE(created_at) = CURRENT_DATE) as closed_today,
        (SELECT COUNT(*) FROM broadcast_logs WHERE status = 'failed' AND DATE(broadcast_at) = CURRENT_DATE) as failed_broadcasts,
        (SELECT COUNT(*) FROM broadcast_logs WHERE DATE(broadcast_at) = CURRENT_DATE) as total_broadcasts_today
    `;
    
    const result = await db.query(query);
    const stats = result.rows[0];
    
    // Broadcast dashboard stats update to WebSocket clients if service is available
    if (webSocketService) {
      webSocketService.broadcastDashboardUpdate(stats);
    }
    
    return stats;
  }
}

module.exports = Ticket;