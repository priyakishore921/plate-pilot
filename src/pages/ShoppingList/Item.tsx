import { Accordion, AccordionDetails, AccordionSummary, Button, Checkbox, Typography } from "@mui/material";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import type { ShoppingItem } from '../Dashboard/types';
import { toggleChecked, updateChecked } from "../../features/shoppingList/shoppingListSlice";

export const Item = ({ item }: { item: ShoppingItem }) => {
  const dispatch = useAppDispatch();

  const handleToggleChecked = () => {
    dispatch(toggleChecked(item.id));
    dispatch(updateChecked({ id: item.id, checked: !item.checked }));
  }
  return (
      <Accordion>
         <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography variant="body2"  sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
          }}>
            <Checkbox
              checked={item.checked}
              onChange={handleToggleChecked}
              sx={{
                padding: 0,
                marginLeft: '-4px',
              }}
            />
            {item.name} [{item.recipes.length} recipes]
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Qty: {item.quantity}
            </Typography>
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="subtitle2">
            Used in:
            <ul>
              {item.recipes.map(recipe => (
                <li key={recipe.id}>{recipe.name}</li>
              ))}
            </ul>
          </Typography>
          <Typography variant="subtitle2">
            Actions: 
            <Link to={'/recipes'}>[View recipes]</Link>
            <Button variant="text" disabled={item.checked} onClick={handleToggleChecked}>[Mark bought]</Button>
          </Typography>
        </AccordionDetails>
      </Accordion>
  );
}
