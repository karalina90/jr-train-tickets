import s from './BoardingDetailsCard.module.css'
import type { Train } from '../../types/trainsTypes'
import { useAppSelector } from '../../store/hooks';
import { meals } from '../../store/data/meals';
import { calcAge } from '../../utils/bill';

interface Props {
    train: Train,
    class_code: string,
    showTravellerDetails?: boolean
}

export default function BoardingDetailsCard({ train: {id, name, departure, arrival, duration},  class_code , showTravellerDetails = false}: Props) {

    const booking = useAppSelector(state => state.booking);

  return (
    <div className={s.boardingDetails}>
        <h3>Boarding Details</h3>
        <div className={s.trainClass}>
            <p>{id} – {name.toUpperCase()}</p>
            <p>Class {class_code} & Tatkal Quota</p>
        </div>

        <div className={s.dateTime}>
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

        {showTravellerDetails && booking.passengers.length > 0 && (
            <div className={s.travellerDetails}>
                <h3>Traveller Details</h3>

                {booking.passengers.map(passenger => (
                    <div key={passenger.id} className={s.travellerRow}>
                        <p>{passenger.fullName}</p>
                        <p>{calcAge(passenger.birthDate) ?? '—'} Yrs</p>
                    </div>
                ))}

                {booking.extraBaggageCount > 0 &&
                    <div className={s.travellerRow}>
                        <p>Extra Baggage</p>
                        <p>{booking.extraBaggageCount}</p>
                    </div>
                }

                 {booking.meals.map(item => {
                    const meal = meals.find(el => el.id === item.id);
                    if (!meal) return null;
                    return (
                        <div key={item.id} className={s.travellerRow}>
                            <p>{meal.name}</p>
                            <p>{item.qty}</p>
                        </div>
                    );
                })}

                <div className={`${s.travellerRow} ${s.email}`}>
                    <p>E-Tickets will be sent to:</p>
                    <p className={s.email}>{booking.passengers.map(passenger => passenger.email).join(' ')}</p>
                </div>
            </div>
        )}
    </div>
  )
}