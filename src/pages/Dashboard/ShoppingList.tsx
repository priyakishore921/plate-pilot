import { Box, Link, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import type { ShoppingItem } from './types';

export const ShoppingList = () => {
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    const fetchShoppingList = () => {
      fetch('http://localhost:3000/shoppingLists')
      .then(res => {
        return res.json();
      })
      .then(data => {
        console.log('shopping list data', data);
        setShoppingList(data);
      })
      .catch(err => {
        console.log('Error in fetching shopping lists ', err);
      })
    }

    fetchShoppingList();
  }, []);

  const firstThreeItems = shoppingList.slice(0, 3).map(item => item.name);

  return (
    <Box
      sx={{flex:1, border: '1px solid #ccc', borderRadius: '4px', padding: '16px'}}
    >
      <Typography variant="h2" gutterBottom>
        ShoppingList
      </Typography>
      <Typography>{shoppingList?.length} items needed</Typography>
      <ul>
      {
        firstThreeItems.map((item, index) => (
          <li><Typography key={index}>{item}</Typography></li>
        ))
        }
      </ul>
      <Link href="/shopping-list">View full List</Link>
    </Box>
  );
}
