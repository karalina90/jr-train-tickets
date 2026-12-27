import s from './MealCard.module.css'
import { useAppDispatch } from '../../store/hooks';
import { addMeal } from '../../store/slices/bookingSlice';

interface Props {
    id: number,
    image: string,
    name: string,
    price: number,
}

export default function MealCard({id,image, name, price}:Props) {

    const dispatch = useAppDispatch();


  return (
    <div className={s.mealCard}>
        <img 
            className={s.mealImage}
            src={image}
            alt={name}
        />

        <div className={s.mealInfo}>
            <p>{name}</p>
            <p>₹{price.toFixed(2)}</p>
            <button type="button" onClick={() => dispatch(addMeal(id))}>Add to Ticket</button>
        </div>
    </div>
  )
}
