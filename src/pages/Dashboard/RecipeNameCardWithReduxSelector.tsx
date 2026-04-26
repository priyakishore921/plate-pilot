import { Typography } from '@mui/material';
import { useAppSelector } from '../../app/hooks';

export const RecipeNameCardWithReduxSelector = ({recipeId}: {recipeId: number}) => {
  const recipes = useAppSelector(state => state.recipes.data);
  console.log('recipes ', recipes);

  const recipe = recipes.filter(recipe => recipe.id === recipeId);
  const recipeName = recipe.length > 0 ? recipe[0].name : 'Unknown Recipe';
  console.log('recipe ', recipe);
  return (
     <Typography variant="body2" sx={{ display: 'inline', marginLeft: '6px'}}>
      {recipeName}
    </Typography>
  );
}
