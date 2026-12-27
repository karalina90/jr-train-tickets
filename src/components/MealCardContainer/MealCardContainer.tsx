import s from './MealCardContainer.module.css'
import MealCard from '../MealCard/MealCard'
import { Link } from 'react-router-dom'
import { meals } from '../../store/data/meals.ts'

export default function MealCardContainer() {
  return (
    <div>
        <div className={s.mealCards}>
            {
                meals.map(el => (
                    <MealCard key={el.id} id={el.id} image={el.image} name={el.name} price={el.price} />
                ))
            }
        </div>
        
        <Link to='#' className={s.viewMore}>View More {'>'}</Link>
    </div>
  )
}
