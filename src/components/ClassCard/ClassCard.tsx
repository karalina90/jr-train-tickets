import s from './ClassCard.module.css'
import type { TrainClass } from '../../types/trainsTypes'
import { Link } from 'react-router-dom'

interface Props extends TrainClass {
    train_id: number
}

export default function ClassCard({ type, status, availability, fareType, price, train_id }: Props) {

    const styles = {
        backgroundColor: type === '3A' 
                        ? '#7DCFB6' : 
                        type === '2A' 
                            ? '#FBD1A2' 
                            : '#F79256'
    }

  return (
    <Link className={s.classCard} to={`/review-booking/${train_id}/${type}`}>
        <div  style={styles}>
            <div>
                <p>{ type }</p>
                <p>{ fareType }</p>
            </div>

            <div>
                <p>{status === 'available' ? 'Avl' : 'WL'} - {availability}</p>
                <p>₹{price}</p>
            </div>
        </div>
    </Link>  
  )
}