import { Box, Card, CardContent, Link, Skeleton, Typography } from '@mui/material';
import { useAppSelector } from '../../app/hooks';
import { selectTodayMeals } from '../../features/mealPlan/selectors';
import type { MealType } from './types';

export const TodayMealsWithReduxSelector = () => {
  const meals = useAppSelector(selectTodayMeals);
  // console.log('[TodayMealsWithReduxSelector] meals', meals);
  const { loading, error } = useAppSelector((state) => state.recipes);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Skeleton variant="rectangular" height={120} width={120} animation="wave" sx={{borderRadius: '4px'}} />
        <Skeleton variant="rectangular" height={120} width={120} animation="wave" sx={{borderRadius: '4px'}} />
        <Skeleton variant="rectangular" height={120} width={120} animation="wave" sx={{borderRadius: '4px'}} />
      </Box>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!meals) {
    return <div>No meals planned</div>;
  }

  return (
    <>
    {
      ['breakfast', 'lunch', 'dinner'].map((mealType) => {
        console.log('mealType ', mealType);
        const meal = meals[mealType as MealType];
        
        console.log('[TodayMealsWithReduxSelector] meals', meals);
        console.log('[TodayMealsWithReduxSelector] meal', meal);
        return (
          <Card key={mealType} sx={{mb: 2}}>
            <CardContent>
              <Typography variant='h2'>{mealType}</Typography>
              <Typography>
                {meal ? meal.name : 'Not planned'}
              </Typography>
              <Link href="#" underline="hover">
                &gt; view recipe
              </Link>
            </CardContent>
          </Card>
        )
      })
    }
    </>
  )
}
