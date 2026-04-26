import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";

export const RecipeNameCard = ( { recipeId }: { recipeId: number}) => {
  const [recipeName, setRecipeName] = useState('');

  useEffect(() => {
    const fetchRecipeName = () => {
      fetch(`http://localhost:3000/recipes/${recipeId}`)
        .then(res => res.json())
        .then(data => {
          console.log('recipe data', data);
          setRecipeName(data.name);
        })
        .catch(err => {
          console.error('Error fetching recipe name', err);
        });
    }

    fetchRecipeName();
  }, [recipeId]);

  return (
    <Typography variant="body2" sx={{ display: 'inline', marginLeft: '6px'}}>
      {recipeName}
    </Typography>
  )
}
