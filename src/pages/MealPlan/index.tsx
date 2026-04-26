import { Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";
import type { Day, WeeklyMealPlan } from "../Dashboard/types";
import { useAppSelector } from "../../app/hooks";
import { RecipeNameCardWithReduxSelector } from "../Dashboard/RecipeNameCardWithReduxSelector";

const WeeklyMealPlan  = () => {

  const daysOfWeek: Day[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const { data: weeklyMealPlan, loading, error } = useAppSelector(state => state.mealPlan);

  if(loading) {
    return <div>Loading...</div>;
  }

  if(error) {
    return <div>Error: {error}</div>;
  }
  if(!weeklyMealPlan) {
    return <div>No data available</div>;
  }
  
  return (
    <>
      <Typography variant="h2" gutterBottom>Meals planned for the week ...</Typography>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>#</TableCell>
            {
            daysOfWeek.map(day => <TableCell key={day}>{day}</TableCell>)
          }
        </TableRow>
        <TableRow>
          <TableCell>Breakfast</TableCell>
          { 
            daysOfWeek.map(day => {
              const breakfast = weeklyMealPlan[day as keyof WeeklyMealPlan]?.breakfast;
              return (
                <TableCell key={day}>
                  {
                    breakfast && <RecipeNameCardWithReduxSelector recipeId={breakfast} />
                  }
                </TableCell>
              );
            })
          }
        </TableRow>
        <TableRow>
          <TableCell>Lunch</TableCell>
          { daysOfWeek.map(day => {
              const lunch = weeklyMealPlan[day as keyof WeeklyMealPlan]?.lunch;
              return (
                <TableCell key={day}>
                  {
                    lunch && <RecipeNameCardWithReduxSelector recipeId={lunch} />
                  }
                </TableCell>
              );
            })
          }
        </TableRow>
        <TableRow>
          <TableCell>Dinner</TableCell>
          { daysOfWeek.map(day => {
              const dinner = weeklyMealPlan[day as keyof WeeklyMealPlan]?.dinner;
              return (
                <TableCell key={day}>
                  {
                    dinner && <RecipeNameCardWithReduxSelector recipeId={dinner} />
                  }
                </TableCell>
              );
            })
          }
        </TableRow>
      </TableBody>

    </Table>
    </>
  );
}

export default WeeklyMealPlan ;

/**
 * update the cell with drop down list to add recipe
 * also add a button to add meal for the day which opens a modal with options to select meal type and recipe
 */