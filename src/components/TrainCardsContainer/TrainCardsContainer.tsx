import s from './TrainCardsContainer.module.css';
import { useAppSelector } from '../../store/hooks';
import TrainCard from '../TrainCard/TrainCard';


export default function TrainCardsContainer() {

    const trainsSearchResults = useAppSelector(store => store.trainsSearchResults.trains)

  return (
    <div className={s.trainCardContainer}>
        {
            trainsSearchResults.map(el => <TrainCard key={el.id} {...el} />)
        }

    </div>
  )
}
