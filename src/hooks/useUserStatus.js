import { useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';



const useUserStatus = (userId, authToken) => {
    useEffect(() => {
        const socket = io(); // Initialize the socket connection

        const handleUserOnline = async () => {
            console.log('Setting user state to online:', userId);
            try {
                const response = await axios.post(`/api/user/online?userId=${userId}`, {}, {
                    headers: {
                        'Authorization': authToken
                    }
                });
                console.log('User online API response:', response.data);
            } catch (error) {
                console.error('Error setting user state online:', error);
            }
        };

        const handleUserOffline = async () => {
            console.log('Setting user state to offline:', userId);
            try {
                const response = await axios.post(`/api/user/offline?userId=${userId}`, {}, {
                    headers: {
                        'Authorization': authToken
                    }
                });
                console.log('User offline API response:', response.data);
            } catch (error) {
                console.error('Error setting user state offline:', error);
            }
        };

        // When socket connects, set user online
        socket.on('connect', () => {
            console.log('Socket connected');
            handleUserOnline();
        });

        // When socket disconnects, set user offline
        socket.on('disconnect', () => {
            console.log('Socket disconnected');
            handleUserOffline();
        });

        // Fallback: Handle browser visibility and unload events
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                console.log('Document hidden, setting user offline');
                handleUserOffline();
            } else {
                console.log('Document visible, setting user online');
                handleUserOnline();
            }
        };

        const handleBeforeUnload = (e) => {
            console.log('Before unload event triggered, setting user offline');
            handleUserOffline();
            e.preventDefault();
            return (e.returnValue = 'Are you sure you want to leave?');
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('beforeunload', handleBeforeUnload);

        // Cleanup on unmount
        return () => {
            handleUserOffline(); // Ensure offline status before disconnecting
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('beforeunload', handleBeforeUnload);
            socket.disconnect(); // Disconnect socket on cleanup
        };
    }, [userId, authToken]);

    return null;
};

export default useUserStatus;
