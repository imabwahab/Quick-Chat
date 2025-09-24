import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";

// Create the Express app and HTTP server (so Socket.io can share the port).
const app = express();
const server = http.createServer(app);

// Allowed origins: a comma-separated CLIENT_URL in production, or any origin in dev.
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((origin) => origin.trim())
  : "*";

// Initialize Socket.io, restricting connections to the configured frontend origin(s).
export const io = new Server(server, {
  cors: { origin: allowedOrigins },
});

// Map of userId -> socketId for currently online users.
export const userSocketMap = {};

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;
  if (userId) userSocketMap[userId] = socket.id;

  // Broadcast the list of online users to everyone.
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  // Relay typing indicators to the targeted receiver only.
  socket.on("typing", ({ receiverId }) => {
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("typing", { senderId: userId });
    }
  });

  socket.on("stopTyping", ({ receiverId }) => {
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("stopTyping", { senderId: userId });
    }
  });

  socket.on("disconnect", () => {
    if (userId) delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

// Middleware.
app.use(express.json({ limit: "4mb" }));
app.use(cors({ origin: allowedOrigins }));

// Routes.
app.get("/api/status", (req, res) => res.send("Server is live"));
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

// Connect to the database, then start listening.
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
});
