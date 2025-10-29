const db = require('../utils/db');
const Ticket = require('../models/Ticket');

class DashboardAggregator {
  constructor(intervalMinutes = 5) {
    this.intervalMinutes = intervalMinutes;
    this.intervalId = null;
  }

  start() {
    // Run immediately once
    this.updateDashboardStats();
    
    // Then run periodically
    this.intervalId = setInterval(() => {
      this.updateDashboardStats();
    }, this.intervalMinutes * 60 * 1000); // Convert minutes to milliseconds
    
    console.log(`Dashboard aggregator started, running every ${this.intervalMinutes} minutes`);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      console.log('Dashboard aggregator stopped');
    }
  }

  async updateDashboardStats() {
    try {
      console.log('Updating dashboard stats...');
      
      // Get the stats using the existing method in the Ticket model
      const stats = await Ticket.getDashboardStats();
      
      // Update or insert the stats into the dashboard_summary table
      const query = `
        INSERT INTO dashboard_summary (metric_name, metric_value, updated_at)
        VALUES 
          ('open_tickets', $1, NOW()),
          ('closed_today', $2, NOW()),
          ('failed_broadcasts', $3, NOW()),
          ('total_broadcasts_today', $4, NOW())
        ON CONFLICT (metric_name)
        DO UPDATE SET 
          metric_value = EXCLUDED.metric_value,
          updated_at = EXCLUDED.updated_at
      `;
      
      await db.query(query, [
        stats.open_tickets,
        stats.closed_today,
        stats.failed_broadcasts,
        stats.total_broadcasts_today
      ]);
      
      console.log('Dashboard stats updated successfully');
    } catch (error) {
      console.error('Error updating dashboard stats:', error);
    }
  }
}

module.exports = DashboardAggregator;