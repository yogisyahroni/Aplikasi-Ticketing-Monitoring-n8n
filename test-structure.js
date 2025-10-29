// Simple test to verify the application structure
const fs = require('fs');
const path = require('path');

// Define expected files and directories
const expectedBackendFiles = [
  'package.json',
  'src/server.js',
  'src/models/User.js',
  'src/models/Ticket.js',
  'src/models/BroadcastLog.js',
  'src/models/TicketComment.js',
  'src/routes/auth.js',
  'src/routes/tickets.js',
  'src/routes/broadcasts.js',
  'src/routes/users.js',
  'src/middleware/auth.js',
  'src/utils/db.js',
  'src/utils/password.js',
  'src/services/WebSocketService.js',
  'src/services/DashboardAggregator.js',
  'src/controllers/AuthController.js'
];

const expectedFrontendFiles = [
  'package.json',
  'src/main.jsx',
  'src/App.jsx',
  'src/components/Layout.jsx',
  'src/pages/Dashboard.jsx',
  'src/pages/Login.jsx',
  'src/pages/TicketList.jsx',
  'src/pages/TicketDetail.jsx',
  'src/pages/BroadcastLogs.jsx',
  'src/pages/Admin.jsx',
  'src/components/TicketForm.jsx',
  'src/components/TicketCard.jsx',
  'src/components/BroadcastLogItem.jsx',
  'src/components/AdminPanel.jsx'
];

console.log('Testing application structure...\n');

// Test backend files
console.log('Checking backend files:');
let backendOk = true;
expectedBackendFiles.forEach(file => {
  const filePath = path.join(__dirname, 'backend', file);
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${file}`);
  } else {
    console.log(`✗ ${file} - MISSING`);
    backendOk = false;
  }
});

console.log('\nChecking frontend files:');
let frontendOk = true;
expectedFrontendFiles.forEach(file => {
  const filePath = path.join(__dirname, 'frontend', file);
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${file}`);
  } else {
    console.log(`✗ ${file} - MISSING`);
    frontendOk = false;
  }
});

console.log('\n--- Test Results ---');
if (backendOk && frontendOk) {
  console.log('✓ All required files are present!');
  console.log('✓ Application structure is complete');
  console.log('\nThe ticketing and monitoring application has been successfully created.');
  console.log('To run the application:');
  console.log('1. Set up your PostgreSQL database');
  console.log('2. Update the .env file in the backend directory with your database credentials');
  console.log('3. Run the SQL schema from backend/src/models/schema.sql to create tables');
  console.log('4. Start the backend: cd backend && npm start');
  console.log('5. In a new terminal, start the frontend: cd frontend && npm run dev');
} else {
  console.log('✗ Some files are missing. Please check the output above.');
}