import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import BottomNav from '../layout/BottomNav';
import { Header } from './Header';

const AppLayout = () => {
  return (
    <Box pb={7}>
      <Header
        title='Plate Pilot'
        subtitle='Recipe your week'
      />
      <Outlet />
      <BottomNav />
    </Box>
  );
}

export default AppLayout;
