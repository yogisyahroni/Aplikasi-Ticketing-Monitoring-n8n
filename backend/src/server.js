const express = require('express');
const http = require('http');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const ticketRoutes = require('./routes/tickets');
const broadcastRoutes = require('./routes/broadcasts');
const userRoutes = require('./routes/users');
const WebSocketService = require('./services/WebSocketService');
const DashboardAggregator = require('./services/DashboardAggregator');
const Ticket = require('./models/Ticket');
const BroadcastLog = require('./models/BroadcastLog');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tickets', ticketRoutes);
app.use('/api/v1/broadcasts', broadcastRoutes);
app.use('/api/v1/users', userRoutes);

// Basic root route
app.get('/', (req, res) => {
  res.json({ message: 'Ticketing & Monitoring API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Initialize WebSocket service
const webSocketService = new WebSocketService(server);

// Initialize Dashboard Aggregator
const dashboardAggregator = new DashboardAggregator(5); // Update every 5 minutes

// Set the WebSocket service in the models
Ticket.setWebSocketService(webSocketService);
BroadcastLog.setWebSocketService(webSocketService);

// Start the server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  
  // Start the dashboard aggregator after the server is running
  dashboardAggregator.start();
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Received SIGTERM, shutting down gracefully');
  dashboardAggregator.stop();
  server.close(() => {
    console.log('Process terminated');
  });
});

process.on('SIGINT', () => {
  console.log('Received SIGINT, shutting down gracefully');
  dashboardAggregator.stop();
  server.close(() => {
    console.log('Process terminated');
  });
});

module.exports = { app, server, webSocketService };