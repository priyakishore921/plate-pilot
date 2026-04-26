import { configureStore } from '@reduxjs/toolkit';
import recipesSlice from '../features/recipes/recipesSlice';
import mealPlanSlice from '../features/mealPlan/mealPlanSlice';
import shoppingListsSlice from '../features/shoppingList/shoppingListSlice';

export const store = configureStore({
  reducer: { // The key names in the object will define the keys in our final state value.
    recipes: recipesSlice,
    mealPlan: mealPlanSlice,
    shoppingList: shoppingListsSlice
  }
});

// Infer the type of 'store'
export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>

// Infer the 'AppDispatch' type from the store itself
export type AppDispatch = AppStore['dispatch'];
