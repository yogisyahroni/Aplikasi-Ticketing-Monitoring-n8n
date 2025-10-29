const db = require('../utils/db');

// TicketComment model
class TicketComment {
  static async create(commentData) {
    const {
      ticket_id,
      user_id,
      comment_text,
      is_internal_note
    } = commentData;
    
    const query = `
      INSERT INTO ticket_comments (ticket_id, user_id, comment_text, is_internal_note)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    
    const result = await db.query(query, [
      ticket_id,
      user_id,
      comment_text,
      is_internal_note || true
    ]);
    
    return result.rows[0];
  }

  static async findByTicketId(ticketId) {
    const query = `
      SELECT tc.*, u.full_name as author_name 
      FROM ticket_comments tc
      LEFT JOIN users u ON tc.user_id = u.id
      WHERE tc.ticket_id = $1
      ORDER BY tc.created_at ASC
    `;
    const result = await db.query(query, [ticketId]);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM ticket_comments WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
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

    const query = `UPDATE ticket_comments SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`;
    values.push(id);

    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM ticket_comments WHERE id = $1 RETURNING *';
    const result = await db.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = TicketComment;