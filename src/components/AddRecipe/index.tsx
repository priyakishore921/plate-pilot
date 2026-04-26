import { Button, Typography, Modal, Box, TextField, Checkbox, FormControlLabel, IconButton, Divider } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { addRecipe } from "../../features/recipes/recipesSlice";
import type { Recipe } from '../../pages/Dashboard/types';

const AddRecipe = () => {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<Recipe, 'id'>>({
    name: '',
    ingredients: [{ name: '', quantity: '' }],
    process: [''],
    tags: [],
    image: '',
    isFavorite: false,
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, name: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, image: e.target.value });
  };

  const handleIsFavoriteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, isFavorite: e.target.checked });
  };

  const handleIngredientChange = (index: number, field: 'name' | 'quantity', value: string) => {
    const updatedIngredients = [...formData.ingredients];
    updatedIngredients[index][field] = value;
    setFormData({ ...formData, ingredients: updatedIngredients });
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: '', quantity: '' }],
    });
  };

  const removeIngredient = (index: number) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter((_, i) => i !== index),
    });
  };

  const handleProcessChange = (index: number, value: string) => {
    const updatedProcess = [...formData.process];
    updatedProcess[index] = value;
    setFormData({ ...formData, process: updatedProcess });
  };

  const addProcessStep = () => {
    setFormData({
      ...formData,
      process: [...formData.process, ''],
    });
  };

  const removeProcessStep = (index: number) => {
    setFormData({
      ...formData,
      process: formData.process.filter((_, i) => i !== index),
    });
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    setFormData({ ...formData, tags });
  };

  const handleSave = async () => {
    try {
      const response = await fetch('http://localhost:3000/recipes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const newRecipe = await response.json();
        dispatch(addRecipe({
          ...newRecipe,
          id: Number(newRecipe.id),
        }));
        handleClose();
        setFormData({
          name: '',
          ingredients: [{ name: '', quantity: '' }],
          process: [''],
          tags: [],
          image: '',
          isFavorite: false,
        });
      }
    } catch (error) {
      console.error('Error saving recipe:', error);
    }
  };

  return (
    <>
      <Button variant="contained" color="primary" onClick={handleOpen}>
        <AddIcon />
        <Typography>Recipe</Typography>
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 600,
            maxHeight: '90vh',
            overflow: 'auto',
            bgcolor: 'background.paper',
            borderRadius: 2,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" component="h2" gutterBottom>
            Add Recipe
          </Typography>
          
          {/* Recipe Name */}
          <TextField
            fullWidth
            label="Recipe Name"
            value={formData.name}
            onChange={handleNameChange}
            margin="normal"
          />

          {/* Image URL */}
          <TextField
            fullWidth
            label="Image URL"
            value={formData.image}
            onChange={handleImageChange}
            margin="normal"
          />

          {/* Tags */}
          <TextField
            fullWidth
            label="Tags (comma-separated)"
            placeholder="e.g., dinner, italian, pasta"
            value={formData.tags.join(', ')}
            onChange={handleTagsChange}
            margin="normal"
          />

          {/* Is Favorite */}
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.isFavorite}
                onChange={handleIsFavoriteChange}
              />
            }
            label="Mark as Favorite"
            sx={{ my: 1 }}
          />

          <Divider sx={{ my: 2 }} />

          {/* Ingredients */}
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
            Ingredients
          </Typography>
          {formData.ingredients.map((ingredient, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'flex-end' }}>
              <TextField
                size="small"
                label="Ingredient Name"
                value={ingredient.name}
                onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                sx={{ flex: 1 }}
              />
              <TextField
                size="small"
                label="Quantity"
                value={ingredient.quantity}
                onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                sx={{ flex: 0.8 }}
              />
              <IconButton
                size="small"
                onClick={() => removeIngredient(index)}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
          <Button size="small" startIcon={<AddIcon />} onClick={addIngredient} sx={{ mb: 2 }}>
            Add Ingredient
          </Button>

          <Divider sx={{ my: 2 }} />

          {/* Process Steps */}
          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
            Process Steps
          </Typography>
          {formData.process.map((step, index) => (
            <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'flex-end' }}>
              <TextField
                fullWidth
                size="small"
                label={`Step ${index + 1}`}
                value={step}
                onChange={(e) => handleProcessChange(index, e.target.value)}
              />
              <IconButton
                size="small"
                onClick={() => removeProcessStep(index)}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}
          <Button size="small" startIcon={<AddIcon />} onClick={addProcessStep} sx={{ mb: 2 }}>
            Add Step
          </Button>

          {/* Action Buttons */}
          <Box sx={{ mt: 3, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save Recipe
            </Button>
            <Button variant="outlined" onClick={handleClose}>
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}

export default AddRecipe;
