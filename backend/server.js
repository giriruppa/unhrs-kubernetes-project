// Entry point — this is what starts the whole server

const app = require('./src/app');
const createTables = require('./src/config/createTables');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Step 1: Create database tables if they don't exist
    await createTables();

    // Step 2: Start the HTTP server
    app.listen(PORT, () => {
      console.log('');
      console.log('🚀 UNHRS Backend Server Started');
      console.log(`📡 Port     : ${PORT}`);
      console.log(`🌍 Mode     : ${process.env.NODE_ENV}`);
      console.log(`🔗 Health   : http://localhost:${PORT}/health`);
      console.log(`🔗 API Base : http://localhost:${PORT}/api`);
      console.log('');
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();