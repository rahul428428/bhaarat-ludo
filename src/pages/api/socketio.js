// pages/api/socketio.js
import { Server } from 'socket.io';

export default function handler(req, res) {
  if (!res.socket.server.io) {
    console.log('Starting Socket.io server...');
    const io = new Server(res.socket.server, {
      path: '/api/socketio', // Ensure this matches the client-side path
      transports: ['websocket'], // Only use WebSocket transport
      cors: {
        origin: 'https://bhaaratludo.com', // Adjust this for your production domain
        methods: ['GET', 'POST'], // Allow these methods for CORS
      },
    });

    res.socket.server.io = io;

    io.on('connection', (socket) => {
      console.log('New client connected:', socket.id);

      // Handle disconnect event
      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
      });
    });
  } else {
    console.log('Socket.io server already running');
  }
  
  res.end();
}
