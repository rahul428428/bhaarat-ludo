import { useEffect, useRef } from 'react';
import axios from 'axios';

const useUserStatus = (userId,authToken) => {

    const isMounted = useRef(false);

    useEffect(() => {
        const handleUserOnline = async () => {

            if (isMounted.current) {
                
                console.log(' setting  user state to online : ', userId);
                axios.post(`/api/user/online?userId=${userId}`,{
                    
                    }, {
                      headers: {
                        'Authorization': authToken
                      }
                    })
                    .then((response) => {
                      console.log(response.data);
                    })
                    .catch(error => {
                      console.error('Error setting  user state online:', error);
                    });
            }   

        };

        if (!isMounted.current) {
            isMounted.current = true;
            handleUserOnline();
        }

        const handleUserOffline = async () => {
            console.log(' setting  user state to offline : ', userId);
            axios.post(`/api/user/offline?userId=${userId}`,{
                
              }, {
                headers: {
                  'Authorization': authToken
                }
              })
              .then((response) => {
                console.log(response.data);
              })
              .catch(error => {
                console.error('Error setting  user state offline:', error);
              });
        };

         

        const handleVisibilityChange = () => {
            if (document.visibilityState === 'hidden') {
                handleUserOffline();
            } else {
                handleUserOnline();
            }
        };

        window.addEventListener('beforeunload', handleUserOffline);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Cleanup the event listeners on component unmount
        return () => {
            handleUserOffline();
            window.removeEventListener('beforeunload', handleUserOffline);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [userId]); // Dependency array ensures effect runs only when userId changes
};

export default useUserStatus;
