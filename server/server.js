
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

const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "4mb" }));

// CORS configuration
app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);

// Root route
app.get("/", (req, res) => {
    res.status(200).send("Chat App Backend Connected Successfully!");
});

// API status
app.get("/api/status", (req, res) => {
    res.status(200).send("Chat App Server is running");
});

// API routes
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);

// Socket.IO setup
export const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST"],
        credentials: true,
    },
});

// Online users
export const userSocketMap = {};

io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;

    if (!userId) {
        console.log("Socket connected without userId:", socket.id);
        socket.disconnect(true);
        return;
    }

    console.log("====================================");
    console.log("✅ FRONTEND SOCKET CONNECTED");
    console.log("👤 User ID:", userId);
    console.log("🔌 Socket ID:", socket.id);
    console.log("====================================");

    userSocketMap[userId] = socket.id;

    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("❌ User Disconnected:", userId);

        if (userSocketMap[userId] === socket.id) {
            delete userSocketMap[userId];
        }

        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

// Start server
const startServer = async () => {
    try {
        console.log("⏳ Connecting to MongoDB...");

        await connectDB();

        console.log("✅ MongoDB Connected Successfully");

        server.listen(PORT, "0.0.0.0", () => {
            console.log("");
            console.log("====================================");
            console.log("🚀 CHAT APP BACKEND STARTED");
            console.log("✅ SERVER CONNECTED SUCCESSFULLY");
            console.log("✅ SOCKET.IO INITIALIZED");
            console.log(`🌐 SERVER PORT: ${PORT}`);
            console.log("====================================");
            console.log("");
        });

    } catch (error) {
        console.error("❌ Server startup error:", error);
        process.exit(1);
    }
};

startServer();
