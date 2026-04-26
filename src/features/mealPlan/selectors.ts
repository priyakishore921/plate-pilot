import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { Day, Recipe, MealEntry, WeeklyMealPlan } from '../../pages/Dashboard/types';

export const selectTodayMeals = createSelector(
  [(state: RootState) => state.mealPlan.data, (state: RootState) => state.recipes.data],
  (mealPlan: WeeklyMealPlan | null, recipes: Recipe[]) => {
    if (!mealPlan || recipes.length === 0) return null;
    
    const today: Day = new Date().toLocaleString('en-US', { weekday: 'long'}).toLowerCase() as Day;

    const todayPlan: MealEntry = mealPlan[today];
    // console.log('todayPlan', todayPlan);

    if(!todayPlan) return null;

    const getRecipeById = (id: number|undefined) => id ? recipes.find((r: Recipe) => r.id === id) : null;

    // const breakfastRecipe = getRecipeById(todayPlan.breakfast);
    // const lunchRecipe = getRecipeById(todayPlan.lunch);
    // const dinnerRecipe = getRecipeById(todayPlan.dinner);

    // console.log('breakfastRecipe', breakfastRecipe);
    // console.log('lunchRecipe', lunchRecipe);
    // console.log('dinnerRecipe', dinnerRecipe);

    return {
      breakfast: getRecipeById(todayPlan.breakfast),
      lunch: getRecipeById(todayPlan.lunch),
      dinner: getRecipeById(todayPlan.dinner),
    }
  }
);

// export const selectWeeklyMealPlan = createSelector(
//   [(state: RootState) => state.mealPlan.data],
//   (data: WeeklyMealPlan | null) => data
// );
