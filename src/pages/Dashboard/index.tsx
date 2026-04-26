import { Box } from '@mui/material';
// import { TodayMeals } from './TodayMeals';
import { TodayMealsWithReduxSelector } from './TodayMealsWithReduxSelctor';
import { QuickActions } from './QuickActions';
// import { WeekCard } from './WeekCard';
import { WeekCard } from './WeekCardWithReduxSelector';
import { ShoppingList } from './ShoppingList';
import { useEffect } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { fetchRecipes } from '../../features/recipes/recipesSlice';
import { fetchWeeklyMealPlan } from '../../features/mealPlan/mealPlanSlice';
import FavoriteRecipes from './FavoriteRecipes';

const Dashboard = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchRecipes());
    dispatch(fetchWeeklyMealPlan());
  }, [dispatch]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
          alignItems: 'flex-start',
        }}
      >
        {/* <TodayMeals /> */}
        <TodayMealsWithReduxSelector />
        <QuickActions />
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4,
          alignItems: 'flex-start',
        }}
      >
        <WeekCard />
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            width: {xs: '100%', md: '400px'}
          }}
        >
          <FavoriteRecipes />
          <ShoppingList />
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;
