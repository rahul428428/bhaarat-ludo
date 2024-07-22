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
import DocIcon from '@heroicons/react/24/solid/DocumentCheckIcon'
import PlayIcn from '@heroicons/react/24/solid/PlayIcon'

import { SvgIcon } from '@mui/material';
import Cookies from 'js-cookie';
 
const storedToken = Cookies.get('authToken');
const storedUser = Cookies.get('authUser') ? JSON.parse(Cookies.get('authUser')) : {};

let  items = [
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
      <SvgIcon fontSize="small">
        <DisputeIcon />
      </SvgIcon>
    )
  },
  {
    title: 'Withdrawals',
    path: '/withdrawalsRequests',
    icon: (
      <SvgIcon fontSize="small">
        <RupeeIcon />
      </SvgIcon>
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
  items = items.filter(item => item.title !== 'Dispute Games' && item.title !== 'Withdrawals');
}

export { items };