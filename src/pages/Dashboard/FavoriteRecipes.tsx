import { Box, Typography } from '@mui/material';
import { useAppSelector } from '../../app/hooks';

const FavoriteRecipes = () => {

  const recipes = useAppSelector(state => state.recipes.data);
  const favoriteRecipes = recipes.filter(recipe => recipe.isFavorite);

  return (
    <Box sx={{border: '1px solid #ccc', borderRadius: '4px', padding: '16px'}}>
      <Typography variant="h2" gutterBottom>Favorite Recipes</Typography>
      {
        favoriteRecipes.length === 0 ? (
          <Box sx={{textAlign: 'center', padding: '32px 0'}}>
            <Typography variant="h3" color="textSecondary">No favorite recipes yet</Typography>
          </Box>
        ) : (
          <Box>
            {favoriteRecipes.map(recipe => (
              <Box key={recipe.id}>{recipe.name}</Box>
            ))}
          </Box>
        )

      }
    </Box>
  );
}

export default FavoriteRecipes;
