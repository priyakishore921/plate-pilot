import { Box, Typography, Link } from "@mui/material";
import type {MealEntry} from './types';
// import { RecipeNameCard } from './RecipeNameCard';
import { RecipeNameCardWithReduxSelector } from './RecipeNameCardWithReduxSelector';

type mealPlanCardProps = {
  mealPlan: MealEntry;
}

export const WeeklyMealPlanCard = ({ mealPlan }: mealPlanCardProps) => {
  console.log('mealPlan ', mealPlan);
  
  return (
    <Box
      sx={{
        // marginBottom: '4px',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      {
        Object.keys(mealPlan).map((key) => {
          const meal = key;
          const recipe = mealPlan[key as keyof MealEntry];
          
          return ( 
            <Box
              sx={{
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '16px',
                marginBottom: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="subtitle1" sx={{ display: 'inline'}} color='secondary'>{meal}</Typography>
                { recipe && (
                  // <RecipeNameCard recipeId={recipe} />
                  <RecipeNameCardWithReduxSelector recipeId={recipe} />
                )}
              </Box>
              <Link href="#" underline="hover">
                &gt; view recipe
              </Link>
            </Box>
          );
        })
      }
    </Box>
  )
}
