import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Recipe } from '../../pages/Dashboard/types';

export const fetchRecipes = createAsyncThunk(
  'recipes/fetch',
  async () => {
    const res = await fetch('http://localhost:3000/recipes');
    const data = await res.json();
    return data.map((recipe: Recipe) => ({
      ...recipe,
      id: Number(recipe.id),
    }));
  }
);

export const updateFavorite = createAsyncThunk(
  'recipes/updateFavorite',
  async ({ id, isFavorite }: { id: number; isFavorite: boolean }) => {
    await fetch(`http://localhost:3000/recipes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isFavorite }),
    });

    return { id, isFavorite };
  }
);

export const createRecipe = createAsyncThunk(
  'recipes/add',
  async (newRecipe: Omit<Recipe, 'id'>) => {
    const recipe = {
      ...newRecipe,
      id: Math.floor(Math.random() * 1000000), // Temporary ID generation
    }
    const response = await fetch('http://localhost:3000/recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(recipe),
    });
    const data = await response.json();
    return { ...data, id: Number(data.id) };
  }
);

const recipesSlice = createSlice({
  name: 'recipes',
  initialState: {
    data: [] as Recipe[],
    loading: false,
    error: null as string | null,
  },
  reducers: {
    toggleFavorite(state, action: { payload: { id: number } }) {
      const recipe = state.data.find(r => r.id === action.payload.id);
      if (recipe) {
        recipe.isFavorite = !recipe.isFavorite;
      }
    },
    filterRecipes(state, action: { payload: { searchTerm: string } }) {
      const { searchTerm } = action.payload;
      state.data = state.data.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    },
    addRecipe(state, action){
      state.data.push(action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Something went wrong';
      })
      // .addCase(createRecipe.fulfilled, (state, action) => {
      //   state.data.push(action.payload);
      // });
    }
});

export const { toggleFavorite, filterRecipes, addRecipe } = recipesSlice.actions;

export default recipesSlice.reducer;

