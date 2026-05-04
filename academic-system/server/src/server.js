require('dotenv').config();
const http = require('http');
const app = require('./app');
const socketConfig = require('./sockets');
const connectDB = require('./config/db');

const server = http.createServer(app);

// Initialize Socket.io
socketConfig.init(server);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Ensure database connects before starting Express
    await connectDB();
    
    // Initialize cron jobs ONLY after DB connects
    require('./jobs/dailyDigest'); 
    
    server.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();
