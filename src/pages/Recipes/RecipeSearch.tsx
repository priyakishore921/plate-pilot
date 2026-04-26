import { Input } from '@mui/material';
import { useMemo, useState } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { filterRecipes} from '../../features/recipes/recipesSlice';
import { debouncedSearch } from '../../utils';

const RecipeSearch = () => {
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const handleRecipeSearch = useMemo(
    () => debouncedSearch((e: React.ChangeEvent<HTMLInputElement>) => {
      console.log('searching recipes...', e.target.value);
      dispatch(filterRecipes({ searchTerm: e.target.value }));
    }, 300),
    [dispatch]
  );

  return (
      <Input
        placeholder="Search recipes..." 
        disableUnderline
        sx={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '8px 12px',
          fontSize: '16px',
          width: {
            sm: '100%',
            md: '30%',
          }
        }}
        value={searchTerm}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setSearchTerm(e.target.value);
          handleRecipeSearch(e);
        }}
      />
  );
}

export default RecipeSearch;
