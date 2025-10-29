const WebSocket = require('ws');
const Ticket = require('./models/Ticket');

class WebSocketService {
  constructor(server) {
    this.wss = new WebSocket.Server({ server });
    this.clients = new Set();

    this.wss.on('connection', (ws) => {
      this.clients.add(ws);
      console.log(`New client connected. Total clients: ${this.clients.size}`);

      ws.on('close', () => {
        this.clients.delete(ws);
        console.log(`Client disconnected. Total clients: ${this.clients.size}`);
      });

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        this.clients.delete(ws);
      });
    });
  }

  // Broadcast message to all connected clients
  broadcast(message) {
    const data = typeof message === 'string' ? message : JSON.stringify(message);
    
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  // Send ticket update to all clients
  broadcastTicketUpdate(ticket) {
    this.broadcast({
      type: 'TICKET_UPDATE',
      data: ticket
    });
  }

  // Send new ticket notification to all clients
  broadcastNewTicket(ticket) {
    this.broadcast({
      type: 'NEW_TICKET',
      data: ticket
    });
  }

  // Send broadcast log update to all clients
  broadcastBroadcastUpdate(log) {
    this.broadcast({
      type: 'BROADCAST_UPDATE',
      data: log
    });
  }

  // Send new broadcast log notification to all clients
  broadcastNewBroadcast(log) {
    this.broadcast({
      type: 'NEW_BROADCAST',
      data: log
    });
  }

  // Send dashboard stats update to all clients
  broadcastDashboardUpdate(stats) {
    this.broadcast({
      type: 'DASHBOARD_UPDATE',
      data: stats
    });
  }
}

module.exports = WebSocketService;