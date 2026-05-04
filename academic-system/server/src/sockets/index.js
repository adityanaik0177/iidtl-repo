const { Server } = require('socket.io');

let io;

module.exports = {
  init: (httpServer) => {
    io = new Server(httpServer, {
      cors: {
        origin: [process.env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:5174'],
        methods: ['GET', 'POST', 'PUT', 'DELETE']
      }
    });

    io.on('connection', (socket) => {
      console.log('Client connected:', socket.id);

      socket.on('joinClassRoom', (classId) => {
        socket.join(classId);
        console.log(`Socket ${socket.id} joined class room ${classId}`);
      });

      socket.on('sendMessage', async (data) => {
        try {
          const ChatMessage = require('../models/ChatMessage');
          
          let userId = data.senderId;
          if (!userId) {
            const User = require('../models/User');
            const user = await User.findOne({ fullName: data.sender });
            if (user) userId = user._id;
          }

          if (userId) {
            await ChatMessage.create({
              senderId: userId,
              roomId: data.roomId,
              content: data.message
            });
          }
        } catch(err) {
          console.error("Socket error saving chat:", err);
        }
        io.to(data.roomId).emit('newMessage', data);
      });

      socket.on('sendAnnouncement', (data) => {
        io.to(data.roomId).emit('newAnnouncement', data);
      });

      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
      });
    });

    return io;
  },
  getIO: () => {
    if (!io) {
      throw new Error('Socket.io not initialized!');
    }
    return io;
  }
};
