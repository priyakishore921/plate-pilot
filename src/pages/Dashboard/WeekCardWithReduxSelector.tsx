import { Box, Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";
import { useAppSelector } from "../../app/hooks";
import type { WeeklyMealPlan } from "./types";
// import { selectWeeklyMealPlan } from '../../features/mealPlan/selectors';
// import { RecipeNameCard } from './RecipeNameCard';
import { RecipeNameCardWithReduxSelector } from './RecipeNameCardWithReduxSelector';

export const WeekCard = () => {
  const { data: weeklyMealPlan, loading, error } = useAppSelector(state => state.mealPlan);
  // console.log('weeklyMealPlan ', weeklyMealPlan);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!weeklyMealPlan) {
    return <div>No data available</div>;
  }

  return (
    <Box sx={{flex: 2, border: '1px solid #ccc', borderRadius: '4px', padding: '16px'}}>
      <Typography variant="h2" gutterBottom>This week</Typography>
      <Table>
        <TableBody>
          {
            Object.keys(weeklyMealPlan).map (day => {
              const breakfast = weeklyMealPlan[day as keyof WeeklyMealPlan].breakfast;
              const lunch = weeklyMealPlan[day as keyof WeeklyMealPlan].lunch;
              const dinner = weeklyMealPlan[day as keyof WeeklyMealPlan].dinner;

              return(
                <TableRow key={day}>
                  <TableCell>{day}</TableCell>
                  <TableCell>
                    {
                      breakfast && <RecipeNameCardWithReduxSelector recipeId={breakfast} />
                    }
                  </TableCell>
                  <TableCell>
                    {
                      lunch &&
                      <RecipeNameCardWithReduxSelector recipeId={lunch} />
                    }
                  </TableCell>
                  <TableCell>
                    { dinner && <RecipeNameCardWithReduxSelector recipeId={dinner} />}
                  </TableCell>
                </TableRow>
              )
            })
          }
        </TableBody>
      </Table>
    </Box>
  );
}
