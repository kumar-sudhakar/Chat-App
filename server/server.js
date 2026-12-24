
import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";

const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json({ limit: "4mb" }));
app.use(cors());

// API status
app.use("/api/status", (req, res) => {
    res.send("Server is live");
});

// API routes
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

// Socket.IO setup
export const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});

// Store online users
export const userSocketMap = {};

// Socket connection
io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;

    if (!userId) {
        console.log("Socket connected without userId:", socket.id);
        return;
    }

    console.log("User Connected:", userId);
    console.log("Socket ID:", socket.id);

    // Add user to online users
    userSocketMap[userId] = socket.id;

    // Send updated online users list
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    // Handle disconnect
    socket.on("disconnect", () => {
        console.log("User Disconnected:", userId);

        // Remove user only if this is their current socket
        if (userSocketMap[userId] === socket.id) {
            delete userSocketMap[userId];
        }

        // Update online users list
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        if (process.env.NODE_ENV !== "production") {
            server.listen(PORT, () => {
                console.log(
                    `Server is running on PORT: ${PORT} => http://localhost:${PORT}/api/status`
                );
            });
        }
    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
};

startServer();
