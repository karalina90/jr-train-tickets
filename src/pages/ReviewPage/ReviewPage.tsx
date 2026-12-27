import s from './ReviewPage.module.css'
import { useParams, Navigate } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks';
import ReviewBookingForm from '../../components/ReviewBookingForm/ReviewBookingForm';
import Terms from '../../components/Terms/Terms';

export default function ReviewPage() {
  
  const { train_code, class_code } = useParams();

  const trainsState = useAppSelector(store => store.trainsSearchResults.trains);

  const targetTrain = trainsState.find(el => el.id === Number(train_code))

  if(!targetTrain) return <Navigate to="/not-found" replace />

  return (
    <div className={s.reviewPage}>
      <div className={s.wrapper}>
        <h2>Review your booking</h2>
        <ReviewBookingForm train_code={train_code} class_code={class_code} />
        <Terms/>

      </div>
    </div>
  )
}
