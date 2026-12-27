import s from './BillDetails.module.css'
import { useAppSelector } from '../../store/hooks';
import { useParams } from 'react-router-dom';
import { getBill } from '../../utils/bill';

export default function BillDetails() {

  const { train_code, class_code } = useParams();
  const trainsState = useAppSelector(state => state.trainsSearchResults.trains);
  const booking = useAppSelector(state => state.booking);
  const searchPassengersCount = useAppSelector(state => state.searchParams.passengersCount);

  const targetTrain = train_code
    ? trainsState.find(el => el.id === Number(train_code))
    : (booking.trainId !== null ? trainsState.find(el => el.id === booking.trainId) : undefined);

  const targetClassCode = class_code ?? booking.classCode ?? undefined;

  const trainClass = targetTrain && targetClassCode
    ? targetTrain.classes.find(el => el.type === targetClassCode)
    : undefined;

  const bill = getBill({
      ticketPrice: trainClass?.price ?? 0,
      passengersCount: booking.passengers.length || searchPassengersCount,
      mealsQty: booking.meals,
      extraBaggageCount: booking.extraBaggageCount,
      appliedOfferCode: booking.appliedOfferCode,
  });


  return (
    <div className={s.billDetails}>
        <h3>Bill details</h3>
        {bill.rows.map(row => (
            <div key={row.label} className={s.row}>
                <p>{row.label}</p>
                <p>{row.value}</p>
            </div>
        ))}

        <div className={s.totalRow}>
            <p>Total Charge</p>
            <p>₹{bill.total.toFixed(2)}</p>
        </div>


    </div>
  )
}
