import HomeIcon from '@heroicons/react/24/solid/HomeIcon';
import CogIcon from '@heroicons/react/24/solid/Cog8ToothIcon';
import LogoutIcon from '@heroicons/react/24/solid/ArrowRightOnRectangleIcon';
import WalletIcon from '@heroicons/react/24/solid/WalletIcon';
import UserIcon from '@heroicons/react/24/solid/UserIcon';
import NotificationIcon from '@heroicons/react/24/solid/BellAlertIcon';
import CurrencyRupee from '@heroicons/react/24/solid/CurrencyRupeeIcon';
import TrophyIcon from '@heroicons/react/24/solid/TrophyIcon';
import SupportIcon from '@heroicons/react/24/solid/QuestionMarkCircleIcon';
import { SvgIcon } from '@mui/material';

export const items = [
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
    title: 'MyWallet',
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
    title: 'Transaction History',
    path: '/transactionhistory',
    icon: (
      <SvgIcon fontSize="small">
        <CurrencyRupee />
      </SvgIcon>
    )
  },
  
  {
    title: 'Settings',
    path: '/settings',
    icon: (
      <SvgIcon fontSize="small">
        <CogIcon />
      </SvgIcon>
    )
  },
  {
    title: 'Notification',
    path: '/auth/login',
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
