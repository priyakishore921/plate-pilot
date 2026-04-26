import {
  Paper,
  BottomNavigation,
  BottomNavigationAction,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
      }}
      elevation={3}
    >
      <BottomNavigation
        value={location.pathname === '/' ? '/' : location.pathname}
        onChange={(_, newValue) => {
          navigate(newValue);
        }}
      >
        <BottomNavigationAction
          label="Home"
          value="/"
          icon={<HomeIcon />}
        />
        <BottomNavigationAction
          label="Recipes"
          value="/recipes"
          icon={<RestaurantIcon />}
        />
        <BottomNavigationAction
          label="Plan"
          value="/meal-plan"
          icon={<CalendarMonthIcon />}
        />
        <BottomNavigationAction
          label="Shopping List"
          value="/shopping-list"
          icon={<ShoppingCartIcon />}
        />
      </BottomNavigation>
    </Paper>
  )
}
