require("dotenv").config();
const path = require("path");
const http = require("http");
const express = require("express");
const cors = require("cors");
const { Server } = require("socket.io");
const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/api/health", (_, res) => res.json({ ok: true, service: "Nebula API" }));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/stories", require("./routes/storyRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "http://localhost:3000" }
});

io.on("connection", (socket) => {
  socket.on("join-user", (userId) => socket.join(`user:${userId}`));
  socket.on("send-message", (message) => {
    if (message?.receiver) io.to(`user:${message.receiver}`).emit("new-message", message);
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  server.listen(PORT, () => console.log(`Nebula API running on http://localhost:${PORT}`));
});
