import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { ShoppingItem } from '../../pages/Dashboard/types';

const initialState = {
  data: [] as ShoppingItem[],
  loading: false,
  error: null as null| string
};

export const fetchShoppingList = createAsyncThunk(
  'shoppingLists/fetch',
  async () => {
    const res = await fetch('http://localhost:3000/shoppingLists');
    const data = await res.json()
    return data.map((item: ShoppingItem) => {
      return {
        ...item,
        id: Number(item.id)
      }
    })
  }
)

export const updateChecked = createAsyncThunk(
  'shoppingLists/updateChecked',
  async ({ id, checked }: { id: number; checked: boolean }) => {
    const res = await fetch(`http://localhost:3000/shoppingLists/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ checked })
    });
    const data = await res.json();
    return {
      ...data,
      id: Number(data.id)
    };
  }
);

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    toggleChecked(state, action) {
      const item = state.data.find(i => i.id === action.payload);
      if (item) {
        item.checked = !item.checked;
      }
    }
  },
  extraReducers: (builder) => (
    builder
    .addCase(fetchShoppingList.pending, state => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchShoppingList.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.data = action.payload;
    })
    .addCase(updateChecked.fulfilled, (state, action) => {
      const item = state.data.find(i => i.id === action.payload.id);
      if (item) {
        item.checked = action.payload.checked;
      }
    })
    .addCase(updateChecked.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Something went wrong';
    })
  )
});

console.log('shoppingListSlice.reducer ', shoppingListSlice.reducer);

export const { toggleChecked } = shoppingListSlice.actions;

export default shoppingListSlice.reducer;
