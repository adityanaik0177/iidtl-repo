const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from environment variables');
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    console.log(`🚀 Cloud Database Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ Database Connection Failed!');
    console.error(`Error: ${error.message}`);
    console.error('Diagnostic: Please check your MongoDB Atlas IP Whitelist and ensure your current IP address is added. Also verify your credentials in the connection string.');
    process.exit(1); // Stop server from starting
  }
};

module.exports = connectDB;
