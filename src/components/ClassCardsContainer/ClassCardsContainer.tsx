import s from './ClassCardsContainer.module.css'
import type { TrainClass } from '../../types/trainsTypes'
import ClassCard from '../ClassCard/ClassCard'

interface Props {
    classes: TrainClass[],
    train_id: number
}

export default function ClassCardsContainer({classes, train_id}: Props) {
  return (
    <div className={s.classContainer}>
        {
            classes.map(el => <ClassCard key={el.type} {...el} train_id={train_id}/>)
        }
    </div>
  )
}
