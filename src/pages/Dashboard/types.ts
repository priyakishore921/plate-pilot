export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type Day = 
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

  export type ShortDay = 
  | 'Mon'
  | 'Tue'
  | 'Wed'
  | 'Thu'
  | 'Fri'
  | 'Sat'
  | 'Sun'

export type MealEntry = Partial<Record<MealType, number>>;

export type WeeklyMealPlan  = Record<Day, MealEntry>;

export type Ingredient = {
  name: string;
  quantity: string;
}

export type Recipe = {
  id: number;
  name: string;
  isFavorite: boolean;
  image: string;
  tags: string[];
  process: string[];
  ingredients: Ingredient[];
}

export type ShoppingItem = {
  id: number;
  name: string;
  quantity: string;
  checked: boolean;
  recipes: Pick<Recipe, 'id' | 'name'>[];
}

