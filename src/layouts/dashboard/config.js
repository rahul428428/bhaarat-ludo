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
    title: 'Dispute Games',
    path: '/disputed-games',
    icon: (
      <SvgIcon fontSize="small">
        <CurrencyRupee />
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

// // Conditionally add the "Dispute Games" item
// if (storedUser.role === 'admin') {
//   items = [
//     ...items.slice(0, 5), // keep the first 5 items unchanged
//     {
//       title: 'Dispute Games',
//       path: '/disputed-games',
//       icon: (
//         <SvgIcon fontSize="small">
//           <DisputeIcon />
//         </SvgIcon>
//       )
//     },
//     ...items.slice(5) // keep the rest of the items unchanged
//   ];
// }

// Remove the "Dispute Games" item if not admin
if (storedUser.role !== 'admin') {
  items = items.filter(item => item.title !== 'Dispute Games');
}

export { items };