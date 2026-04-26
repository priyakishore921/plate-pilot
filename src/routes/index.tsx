import { createBrowserRouter } from 'react-router-dom';
import  AppLayout from '../layout/AppLayout';
import Dashboard from '../pages/Dashboard';
import Recipes from '../pages/Recipes';
import MealPlan from '../pages/MealPlan';
import ShoppingList from '../pages/ShoppingList';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'recipes', element: <Recipes /> },
      { path: 'meal-plan', element: <MealPlan /> },
      { path: 'shopping-list', element: <ShoppingList /> }

    ]
  }
]);
