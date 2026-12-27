import s from './ReviewBookingForm.module.css'
import PassengerInfoForm from '../PassengerInfoForm/PassengerInfoForm'
import BoardingDetailsCard from '../BoardingDetailsCard/BoardingDetailsCard'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import Button from '../Button/Button';
import MealCardContainer from '../MealCardContainer/MealCardContainer';
import Offers from '../Offers/Offers';
import ApplyCode from '../ApplyCode/ApplyCode';
import ExtraBaggage from '../ExtraBaggage/ExtraBaggage';
import BillDetails from '../BillDetails/BillDetails';
import CancelButton from '../CancelButton/CancelButton';
import { saveBooking } from '../../store/slices/bookingSlice';
import type { Passenger } from '../../store/slices/bookingSlice';


interface Props {
    train_code?: string,
    class_code?: string
}

const emptyPassenger = (): Passenger => ({ id: crypto.randomUUID(), fullName: '', phone: '', email: '', birthDate: '' });

export default function ReviewBookingForm({ train_code, class_code }: Props) {

    const trainsState = useAppSelector(store => store.trainsSearchResults.trains);

    const passengersCount = useAppSelector(store => store.searchParams.passengersCount);

    const targetTrain = trainsState.find(el => el.id === Number(train_code))

    const dispatch = useAppDispatch();

    const [passengers, setPassengers] = useState<Passenger[]>(() =>
      Array.from({ length: passengersCount }, emptyPassenger)
    );

    const handlePassengerChange = (index: number, field: keyof Passenger, value: string) => {
        setPassengers(prev => prev.map((p, i) => i === index ? { ...p, [field]: value } : p));
    }

    const isFormValid = passengers.every(p =>
        p.fullName.trim() && p.phone.trim() && p.email.trim() && p.birthDate.trim()
    );

    const handleBookNow = () => {
        if (!targetTrain || !class_code) return;
        dispatch(saveBooking({ trainId: targetTrain.id, classCode: class_code, passengers }));
    }


  return (
    <form className={s.reviewBookingForm}>
        {
        !targetTrain || !class_code
        ?<p>No train found</p>
        :<BoardingDetailsCard train={targetTrain} class_code={class_code} />
      }

      {passengers.map((p, i) => (
        <PassengerInfoForm
          key={p.id}
          index={i}
          passenger={p}
          onChange={(field, value) => handlePassengerChange(i, field, value)}
        />
      ))}

      <MealCardContainer/>

      <Offers/>

      <div className={s.CodeBaggage}>
        <ApplyCode/>
        <ExtraBaggage/>
      </div>

      <BillDetails/>

      <div className={s.buttonsBlock}>
        <p>Discounts, offers and price concessions will be applied later during payment</p>

        <Button btnText='Book Now' route="/payment" width={400} height={56} onClick={handleBookNow} disabled={!isFormValid} />

        <CancelButton/>
      </div>

    </form>
  )
}
