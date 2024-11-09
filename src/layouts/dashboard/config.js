import React, { useState, useEffect } from 'react';
import HomeIcon from '@heroicons/react/24/solid/HomeIcon';
import CogIcon from '@heroicons/react/24/solid/Cog8ToothIcon';
import LogoutIcon from '@heroicons/react/24/solid/ArrowRightOnRectangleIcon';
import WalletIcon from '@heroicons/react/24/solid/WalletIcon';
import UserIcon from '@heroicons/react/24/solid/UserIcon';
import NotificationIcon from '@heroicons/react/24/solid/BellAlertIcon';
import CurrencyRupee from '@heroicons/react/24/solid/CurrencyRupeeIcon';
import TrophyIcon from '@heroicons/react/24/solid/TrophyIcon';
import SupportIcon from '@heroicons/react/24/solid/QuestionMarkCircleIcon';
import DisputeIcon from '@heroicons/react/24/solid/PuzzlePieceIcon';
import RupeeIcon from '@heroicons/react/24/solid/CurrencyRupeeIcon';
import DocIcon from '@heroicons/react/24/solid/DocumentCheckIcon';
import PlayIcn from '@heroicons/react/24/solid/PlayIcon';
import UsersIcon from '@heroicons/react/24/solid/UsersIcon';
import { SvgIcon } from '@mui/material';
import Cookies from 'js-cookie';
import axios from 'axios';
import io from 'socket.io-client';

const storedToken = Cookies.get('authToken');
const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

// Function to play the notification sound
const playNotificationSoundWithdraw = () => {
  const audio = new Audio('/sound/coinsound.mp3');
  audio.play().catch((error) => {
    console.error('Failed to play sound:', error);
  });
};

// Function to play the notification sound
const playNotificationActiveUser = () => {
  const audio = new Audio('/sound/ActiveUserSound.mp3');
  audio.play().catch((error) => {
    console.error('Failed to play sound:', error);
  });
};


// Function to play the notification sound
const playNotificationSoundDispute = () => {
  const audio = new Audio('/sound/DisputeSound.mp3');
  audio.play().catch((error) => {
    console.error('Failed to play sound:', error);
  });
};

const useDisputeCount = () => {
  const [disputeCount, setDisputeCount] = useState(0);

  useEffect(() => {
    // Fetch initial count of disputed games
    const fetchDisputeCount = async () => {
      try {
        const response = await axios.get(`api/gamesession/getDisputeGamesCount?userId=${storedUser.user_id}`, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });
        
        setDisputeCount(response.data);
      } catch (error) {
        console.error('Error fetching dispute games count:', error);
      }
    };

    if(storedUser.role === 'admin'){
      fetchDisputeCount();
    }

    

    // Set up socket connection
    const socket = io();
    // Listen for dispute game creation events
    socket.on('disputeGameCreated', () => {
      setDisputeCount(prevCount => prevCount + 1);
      playNotificationSoundDispute();
    });

    // Clean up on component unmount
    return () => {
      socket.disconnect();
    };
  }, [disputeCount]);

  return disputeCount;
};

const useWithdrawCount = () => {
  const [withdrawCount, setwithdrawCount] = useState(0);

  useEffect(() => {
    // Fetch initial count of disputed games
    const fetchWithdrawCount = async () => {
      try {
        const response = await axios.get(`api/payment/getWithdrawReqCount?userId=${storedUser.user_id}`, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });
        
        setwithdrawCount(response.data);
      } catch (error) {
        console.error('Error fetching dispute games count:', error);
      }
    };
    
    if(storedUser.role === 'admin'){
      fetchWithdrawCount();
    }


    

    // Set up socket connection
    const socket = io();
    // Listen for dispute game creation events
    socket.on('withdrawReqCreated', () => {
      setwithdrawCount(prevCount => prevCount + 1);
      playNotificationSoundWithdraw(); // Play the notification sound
    });

    // Clean up on component unmount
    return () => {
      socket.disconnect();
    };
  }, [withdrawCount]);

  return withdrawCount;
};

const useOnlineUsersCount = () => {
  const [usersCount, setusersCount] = useState(0);

  useEffect(() => {
    // Fetch initial count of disputed games
    const fetchUsersCount = async () => {
      try {
        const response = await axios.get(`api/user/onlineusersCount?userId=${storedUser.user_id}`, {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });
        
        setusersCount(response.data);
      } catch (error) {
        console.error('Error fetching dispute games count:', error);
      }
    };

    if(storedUser.role === 'admin'){
      fetchUsersCount();
    }

      

    // Set up socket connection
    const socket = io();
   
    socket.on('user-active', ({user}) => {
      
      if (user.user_id !== storedUser.user_id) {
       
        setusersCount(prevCount => prevCount + 1);
      }

      if (storedUser.role === 'admin' && storedUser.user_id !== 11 && user.user_id !== storedUser.user_id && user.user_id !== 5 && user.user_id !== 6 
         && user.user_id !== 8 && user.user_id !== 9 && user.user_id !== 342  && user.user_id !== 11  && user.user_id !== 18   && user.user_id !== 53
      ) {
        console.log('User came online with id:', user.user_id);
        playNotificationActiveUser(); // Play the notification sound
      }
    
    });

    socket.on('user-inactive', ({userId}) => {
      
      if (userId!== storedUser.user_id) {
        setusersCount(prevCount => prevCount - 1);
      }
    });

    // Clean up on component unmount
    return () => {
      socket.disconnect();
    };
  }, [usersCount]);

  return usersCount;
};

const items = () => {
  const disputeCount = useDisputeCount();
  const withdrawCount = useWithdrawCount();
  const usersCount = useOnlineUsersCount();
  console.log('  dispute games count:',disputeCount);
  let itemsList = [
    {
      title: 'Home',
      path: '/',
      icon: (
        <SvgIcon fontSize="small">
          <HomeIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Profile',
      path: '/account',
      icon: (
        <SvgIcon fontSize="small">
          <UserIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Wallet',
      path: '/wallet',
      icon: (
        <SvgIcon fontSize="small">
          <WalletIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Games History',
      path: '/gameshistory',
      icon: (
        <SvgIcon fontSize="small">
          <TrophyIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Dispute Games',
      path: '/disputed-games',
      icon: (
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <SvgIcon fontSize="small" style={{ width: '24px', height: '24px' }}>
            <DisputeIcon style={{ width: '100%', height: '100%' }} />
          </SvgIcon>
          {disputeCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px', // Adjust as needed
              right: '-4px', // Adjust as needed
              fontSize: '0.75rem', // Adjust font size as needed
              color: 'white', // Optional: Change color if needed
              backgroundColor: 'red', // Optional: Ensure background for visibility
              borderRadius: '50%',
              width: '16px', // Adjust width as needed
              height: '16px', // Adjust height as needed
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              lineHeight: '16px' // Align text vertically
            }}>
              {disputeCount}
            </span>
            )}
        </div>   
      )
    },
    {
      title: 'Withdrawals',
      path: '/withdrawalsRequests',
      icon: (
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <SvgIcon fontSize="small" style={{ width: '24px', height: '24px' }}>
            <RupeeIcon style={{ width: '100%', height: '100%' }} />
          </SvgIcon>
          {withdrawCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px', // Adjust as needed
              right: '-4px', // Adjust as needed
              fontSize: '0.75rem', // Adjust font size as needed
              color: 'white', // Optional: Change color if needed
              backgroundColor: 'red', // Optional: Ensure background for visibility
              borderRadius: '50%',
              width: '16px', // Adjust width as needed
              height: '16px', // Adjust height as needed
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              lineHeight: '16px' // Align text vertically
            }}>
              {withdrawCount}
            </span>
            )}
        </div>   
      )
    },{
      title: 'Online Users',
      path: '/active-users',
      icon: (
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <SvgIcon fontSize="small" style={{ width: '24px', height: '24px' }}>
            <UsersIcon style={{ width: '100%', height: '100%' }} />
          </SvgIcon>
          {usersCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px', // Adjust as needed
              right: '-4px', // Adjust as needed
              fontSize: '0.75rem', // Adjust font size as needed
              color: 'white', // Optional: Change color if needed
              backgroundColor: 'green', // Optional: Ensure background for visibility
              borderRadius: '50%',
              width: '16px', // Adjust width as needed
              height: '16px', // Adjust height as needed
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              lineHeight: '16px' // Align text vertically
            }}>
              {usersCount}
            </span>
            )}
        </div>   
      )
    },
    {
      title: 'How to Play',
      path: '/playInstructions',
      icon: (
        <SvgIcon fontSize="small">
          <PlayIcn />
        </SvgIcon>
      )
    },
    {
      title: 'Transaction History',
      path: '/transactionhistory',
      icon: (
        <SvgIcon fontSize="small">
          <CurrencyRupee />
        </SvgIcon>
      )
    },
    {
      title: 'All Policies',
      path: '/allPolicy',
      icon: (
        <SvgIcon fontSize="small">
          <DocIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Notification',
      path: '/notifications',
      icon: (
        <SvgIcon fontSize="small">
          <NotificationIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Support',
      path: '/support',
      icon: (
        <SvgIcon fontSize="small">
          <SupportIcon />
        </SvgIcon>
      )
    },
    {
      title: 'Logout',
      path: '/auth/login',
      icon: (
        <SvgIcon fontSize="small">
          <LogoutIcon />
        </SvgIcon>
      )
    }
  ];

  // Remove the "Dispute Games" and "Withdrawals" items if not admin
  if (storedUser.role !== 'admin') {
    itemsList = itemsList.filter(item => item.title !== 'Dispute Games' && item.title !== 'Withdrawals' &&  item.title !=='Online Users' );
  }

  return itemsList;
};

export { items };
