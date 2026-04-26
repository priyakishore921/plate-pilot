import { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { fetchShoppingList } from "../../features/shoppingList/shoppingListSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { Item } from './Item';

const ShoppingList = () => {
  const dispatch = useAppDispatch();
  const { data: shoppingLists, loading, error } = useAppSelector(state => state.shoppingList);

  useEffect(() => {
    dispatch(fetchShoppingList());
  }, [dispatch]);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (!shoppingLists || shoppingLists.length === 0) {
    return <Typography>No items in the shopping list.</Typography>;
  }

  const checked = shoppingLists.filter(item => item.checked).length;

  return (
    <Box>
      <Typography variant="h2" gutterBottom display="flex" alignItems="center" gap={1}>
        <ShoppingCartIcon /> Shopping list based on the meal plan for the week
      </Typography>
      <Typography variant="body2" gutterBottom>
        {shoppingLists.length} {shoppingLists.length === 1 ? 'item' : 'items'} • {checked} checked • {shoppingLists.length - checked} remaining
      </Typography>
      {
        shoppingLists.map((list, index) => (
          <Item key={index} item={list} />
        ))
      }
    </Box>
  );
}

export default ShoppingList;