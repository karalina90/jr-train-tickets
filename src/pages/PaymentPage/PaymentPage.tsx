import { Navigate } from 'react-router'
import s from './PaymentPage.module.css'
import BillDetails from '../../components/BillDetails/BillDetails'
import PaymentForm from '../../components/PaymentForm/PaymentForm'
import Offers from '../../components/Offers/Offers'
import ApplyCode from '../../components/ApplyCode/ApplyCode'
import ExtraBaggage from '../../components/ExtraBaggage/ExtraBaggage'
import BoardingDetailsCard from '../../components/BoardingDetailsCard/BoardingDetailsCard'
import Terms from '../../components/Terms/Terms'
import { useAppSelector } from '../../store/hooks'
import { getBill } from '../../utils/bill'


export default function PaymentPage() {

  const booking = useAppSelector(state => state.booking);

  const trains = useAppSelector(state => state.trainsSearchResults.trains);

  const passengersCount = useAppSelector(state => state.booking.passengers.length || state.searchParams.passengersCount);

  const train = booking.trainId !== null ? trains.find(el => el.id === booking.trainId) : undefined;

  if (!train || !booking.classCode) return <Navigate to="/not-found" replace />;

  const trainClass = train.classes.find(el => el.type === booking.classCode);

  const bill = getBill({
      ticketPrice: trainClass?.price ?? 0,
      passengersCount,
      mealsQty: booking.meals,
      extraBaggageCount: booking.extraBaggageCount,
      appliedOfferCode: booking.appliedOfferCode,
  });

  const totalText = Number.isInteger(bill.total) ? String(bill.total) : bill.total.toFixed(2);
  

  return (
    <div className={s.paymentPage}>
      <div className={s.wrapper}>

        <h2>Pay <span className={s.price}>₹{totalText}</span> to confirm booking</h2>

        <BoardingDetailsCard train={train} class_code={booking.classCode} showTravellerDetails />

        <Offers/>

        <div className={s.CodeBaggage}>
          <ApplyCode/>
          <ExtraBaggage/>
        </div>
        
        <BillDetails/>

        <PaymentForm />

        <Terms/>
      </div>
    </div>
  )
}
