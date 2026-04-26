import { Box, Card, Skeleton, Typography } from '@mui/material';
import { useAppSelector } from '../../app/hooks';
import RecipeSearch from './RecipeSearch';
import FavoriteButton from './FavoriteButton';
import AddRecipe from '../../components/AddRecipe';

const Recipes = () => {

  const { data: recipes, loading, error } = useAppSelector(state => state.recipes);

  /**
   * If user landed on /recipes route directly, we need to fetch the recipes data.
   * But since we are fetching recipes data in Dashboard page, we can also test this 
   * component by navigating to Dashboard page first and then to Recipes page. 
   * This way we can avoid making an extra API call for fetching recipes data.
   */

  if (loading) {
    return (
      <Skeleton
        height={50}
        sx={{
          width: {
            sx: '200px',
            md: '500px'
          },
          marginLeft: {
            md: '50px'
          },
          marginRight: {
            md: '50px'
          }
        }}
      />
    )
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          marginBottom: 2,
          padding: '0 16px',
          gap: 10
        }}
      >
        <RecipeSearch />
        {/* <Button variant="contained" color="primary" sx={{flex: '0 0 auto', padding: '10px 20px'}}>
          Add Recipe
        </Button> */}
        <AddRecipe />
      </Box>
      <Box
        sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)'
        }
      }}
    >
      {
        recipes.map(recipe => {
          return (
            <Card
              key={recipe.id}
              sx={{
                mb: 2, 
                mr: 2,
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <Typography key={recipe.id} variant='body2'>{recipe.name}</Typography>
              { recipe.tags && (
                <Typography variant='caption' color='text.secondary'>
                  {recipe.tags.join(', ')}
                </Typography>
              )}
              <FavoriteButton isFavorite={recipe.isFavorite} id={recipe.id} />
            </Card>
          )
        })
      }
    </Box>
    </Box>
  );
}

export default Recipes;