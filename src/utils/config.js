require('dotenv').config();

const config = {
  PORT: process.env.PORT || 4100,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3100',
};

module.exports = config;
