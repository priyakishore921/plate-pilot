import { useEffect, useState } from 'react';
// import { Box, Typography, Table, TableBody, TableCell, TableRow } from '@mui/material';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import type { WeeklyMealPlan  } from './types';
// import { RecipeNameCard } from './RecipeNameCard';
import { RecipeNameCardWithReduxSelector } from './RecipeNameCardWithReduxSelector';

export const WeekCard = () => {
  const [mealPlan, setWeeklyMealPlan ] = useState<WeeklyMealPlan >();

  useEffect(() => {
    const fetchWeeklyMealPlan  = () => {
      fetch('http://localhost:3000/mealPlan')
      .then(res => res.json())
      .then(data => setWeeklyMealPlan (data))
      .catch(err => console.error('Error fetching meal plan', err));
    }
    fetchWeeklyMealPlan ();
  }, []);

  if (!mealPlan) {
    return <div>Loading...</div>;
  }

  return (
   <Box sx={{flex: 1, border: '1px solid #ccc', borderRadius: '4px', padding: '16px'}}>
    <Typography variant="h2" gutterBottom>This week</Typography>
      <Table>
        <TableBody>
          {
            Object.keys(mealPlan).map(day => {
            const breakfast = mealPlan[day as keyof WeeklyMealPlan ].breakfast;
            const lunch = mealPlan[day as keyof WeeklyMealPlan ].lunch;
            const dinner = mealPlan[day as keyof WeeklyMealPlan ].dinner;

            console.log(mealPlan[day as keyof WeeklyMealPlan ]);

            return (
              <TableRow key={day}>
              <TableCell>{day}</TableCell>
              <TableCell>
                {
                  breakfast ? (
                    // <RecipeNameCard recipeId={breakfast} />
                     <RecipeNameCardWithReduxSelector recipeId={breakfast} />
                  ) : ""
                }
                </TableCell>
              <TableCell>
                 {
                  lunch ? (
                    <RecipeNameCardWithReduxSelector recipeId={lunch} />
                  ) : ""
                }
              </TableCell>
              <TableCell>
                {
                  dinner ? (
                    <RecipeNameCardWithReduxSelector recipeId={dinner} />
                  ) : ""
                }
                </TableCell>
              </TableRow>
            )})
          }
        </TableBody>
      </Table>
    </Box>
  );
}
