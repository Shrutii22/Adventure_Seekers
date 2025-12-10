const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files

// Create HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server);

// When a client connects
io.on('connection', (socket) => {
    console.log('A user connected');

    // Listen for notifications from the client
    socket.on('send-notification', (data) => {
        // Emit the notification to all connected clients
        io.emit('notification', data);
        console.log(`Notification sent to ${data.recipient}: ${data.message}`);
    });

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
