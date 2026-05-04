const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

socket.on("connect", () => {
  console.log("Connected to server");
  
  const roomId = "test-room";
  socket.emit("joinClassRoom", roomId);
  
  socket.on("newMessage", (data) => {
    console.log("Received new message:", data);
    process.exit(0);
  });

  console.log("Sending message...");
  socket.emit("sendMessage", {
    roomId,
    sender: "Test Student",
    message: "Hello world!",
    timestamp: new Date().toLocaleTimeString()
  });
});
