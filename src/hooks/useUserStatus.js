// hooks/useUserStatus.js
import { useEffect } from 'react';
import io from 'socket.io-client';

const useUserStatus = (userId, authToken) => {
  useEffect(() => {
    // Connect to Socket.io server
    const socket = io('https://bhaaratludo.com', {
      path: '/api/socketio', // Ensure this matches your backend API route
      transports: ['websocket'], // Only allow WebSocket transport
      auth: {
        token: authToken, // Pass authorization token if necessary
      },
    });

    // Handle successful connection
    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
      // Handle setting the user online here (optional)
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('Socket disconnected:', socket.id);
      // Handle setting the user offline here (optional)
    });

    // Cleanup on component unmount or user ID change
    return () => {
      socket.disconnect();
    };
  }, [userId, authToken]); // Only re-run if userId or authToken changes
};

export default useUserStatus;
