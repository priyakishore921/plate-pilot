import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { Typography } from '@mui/material';
import { WeeklyMealPlanCard } from './MealPlanCard';
import type { MealEntry } from './types';

export const TodayMeals = () => {

  const [mealPlan, setWeeklyMealPlan ] = useState<MealEntry|null>();

  useEffect(() => {
    const fetchTodayMeals = ( ) => {
      const dayOfTheWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLocaleLowerCase();
      console.log('dayOfTheWeek', dayOfTheWeek);
      fetch('http://localhost:3000/mealPlan')
        .then(res => res.json())
        .then(data => {
          console.log('meal plan data', data);
          setWeeklyMealPlan (data[dayOfTheWeek]);
        })
        .catch(err => {
          console.error('Error fetching meal plan', err);
        });
    };
    fetchTodayMeals();
  }, []);

  if (!mealPlan) {
    return <div>Loading...</div>;
  }

  return (
    <Box sx={{border: '1px solid #ccc', borderRadius: '4px', padding: '16px'}}>
      <Typography variant="h2" gutterBottom>
        Today's Meals
      </Typography>
      <WeeklyMealPlanCard mealPlan={mealPlan} />
    </Box>
  );
}
