const crypto = require('crypto');

// Simple hash function for development (not suitable for production)
const hashPassword = async (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
  const hashedInput = crypto.createHash('sha256').update(password).digest('hex');
  return hashedInput === hashedPassword;
};

module.exports = {
  hashPassword,
  comparePassword
};