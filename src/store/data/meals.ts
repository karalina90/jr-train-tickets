import type { Meal } from "../../types/mealsTypes"
import paneer_tikka from '../../components/MealCard/media/paneer_tikka.png'
import tandoori_chicken from '../../components/MealCard/media/tandoori_chicken.png'
import aloo_paratha from '../../components/MealCard/media/aloo_paratha.png'

export const meals: Meal [] = [
    {id: 1, image: paneer_tikka,  name: "Paneer Tikka Rice Bowl - Mini", price: 200 },
    { id: 2, image: tandoori_chicken, name: "Grilled Tandoori Chicken With Dry Fruits", price: 500 },
    { id: 3, image: aloo_paratha, name: "Aloo Paratha Curd Meal (2 Pcs)",   price: 120 },
]