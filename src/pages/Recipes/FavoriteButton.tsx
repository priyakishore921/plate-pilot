import { IconButton } from '@mui/material';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { useAppDispatch } from '../../app/hooks';
import { toggleFavorite, updateFavorite } from '../../features/recipes/recipesSlice';

const FavoriteButton = ({ isFavorite, id }: { isFavorite: boolean; id: number }) => {
  const dispatch = useAppDispatch();

  const toggleFav = () => {
    console.log('toggling favorite status...');
    dispatch(toggleFavorite({ id })); // instant
    dispatch(updateFavorite({ id, isFavorite: !isFavorite })); // update backend
  }
  return (
    <IconButton sx={{ padding: 0 }} onClick={toggleFav}>
      <StarRoundedIcon
        sx={{ color: isFavorite ? 'primary.main' : '#ccc' }}
      />
    </IconButton>
  );
}

export default FavoriteButton;
