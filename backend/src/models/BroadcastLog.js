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

// BroadcastLog model
class BroadcastLog {
  static setWebSocketService(service) {
    webSocketService = service;
  }
  
  static async create(logData) {
    const {
      tracking_number,
      consignee_phone,
      status,
      message_content,
      error_message
    } = logData;
    
    const query = `
      INSERT INTO broadcast_logs (tracking_number, consignee_phone, status, message_content, error_message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    
    const result = await db.query(query, [
      tracking_number,
      consignee_phone,
      status,
      message_content,
      error_message
    ]);
    
    const newLog = result.rows[0];
    
    // Broadcast new broadcast log to WebSocket clients if service is available
    if (webSocketService) {
      webSocketService.broadcastNewBroadcast(newLog);
    }
    
    return newLog;
  }

  static async findById(id) {
    const query = 'SELECT * FROM broadcast_logs WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }

  static async findAll(filters = {}) {
    let query = 'SELECT * FROM broadcast_logs';
    const params = [];
    const conditions = [];

    if (filters.status) {
      conditions.push(`status = $${params.length + 1}`);
      params.push(filters.status);
    }

    if (filters.tracking_number) {
      conditions.push(`tracking_number = $${params.length + 1}`);
      params.push(filters.tracking_number);
    }

    if (filters.consignee_phone) {
      conditions.push(`consignee_phone = $${params.length + 1}`);
      params.push(filters.consignee_phone);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY broadcast_at DESC';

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

    const query = `UPDATE broadcast_logs SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    const result = await db.query(query, values);
    const updatedLog = result.rows[0];
    
    // Broadcast broadcast log update to WebSocket clients if service is available
    if (webSocketService && updatedLog) {
      webSocketService.broadcastBroadcastUpdate(updatedLog);
    }
    
    return updatedLog;
  }

  static async delete(id) {
    const query = 'DELETE FROM broadcast_logs WHERE id = $1 RETURNING *';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = BroadcastLog;