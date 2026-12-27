import s from './TrainCard.module.css'
import type { Train } from '../../types/trainsTypes'
import ClassCardsContainer from '../ClassCardsContainer/ClassCardsContainer'

interface Props extends Train {}

export default function TrainCard({ id, name, runsOn, departure, arrival, duration, classes }: Props) {
  return (
        <div className={s.trainCard}>
            <p>{ id } - { name }</p>
            <div className={s.runsOn}>
                <p>Runs on</p>
                <span>{ runsOn }</span>
            </div>

            <div className={s.routeInfo}>
                <div>
                    <p>{ departure.date }</p>
                    <p>{ departure.time }</p>
                    <p>{ departure.station } - { departure.code }</p>
                </div>

                <p>{ duration }</p>

                <div>
                    <p>{ arrival.date }</p>
                    <p>{ arrival.time }</p>
                    <p>{ arrival.station } - { arrival.code }</p>
                </div>
            </div>

            <ClassCardsContainer classes={classes} train_id={id}/>
        </div>
  )
}