import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { WeeklyMealPlan } from '../../pages/Dashboard/types';

const initialState  = {
  data: null as null | WeeklyMealPlan,
  loading: false,
  error: null as string | null
};

export const fetchWeeklyMealPlan = createAsyncThunk(
  'fetch/mealPlan',
  async () => {
    const res = await fetch('http://localhost:3000/mealPlan');
    return res.json();
  }
);

const mealPlanSlice = createSlice({
  name: 'mealPlan',
  initialState,
  reducers: {
    // setMeal(state, action: { payload: { day: Day; mealType: MealType; recipeId: number } }) {
    //   const { day, mealType, recipeId } = action.payload;
    //   state[data][day][mealType] = recipeId;
    // }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeeklyMealPlan.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeeklyMealPlan.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.data = action.payload
      })
      .addCase(fetchWeeklyMealPlan.rejected, (state, action) => {
        state.loading = false;
        state.data = null;
        state.error = action.error.message || 'Something went wrong';
      })
  }
});

// export const { setMeal } = mealPlanSlice.actions;
export default mealPlanSlice.reducer;
