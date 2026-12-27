import s from './TicketConfirmationCard.module.css'
import { useAppSelector } from '../../store/hooks'
import { meals } from '../../store/data/meals.ts'
import { getBill } from '../../utils/bill'
import type { Train } from '../../types/trainsTypes'


interface Props {
    train: Train
}


export default function TicketConfirmationCard({ train }: Props) {

    const booking = useAppSelector(state => state.booking)
    


    const trainClass = train.classes.find(c => c.type === booking.classCode)
    const bill = getBill({
        ticketPrice: trainClass?.price ?? 0,
        passengersCount: booking.passengers.length,
        mealsQty: booking.meals,
        extraBaggageCount: booking.extraBaggageCount,
        appliedOfferCode: booking.appliedOfferCode,
    })

  return (
    <div className={s.confirmation}>
        <div className={s.tripDetails}>
            <div className={s.confirmation_id}>
                <p>PNR No: 1234567890</p>
                <p>Transaction ID : 351511859256378</p>
            </div>

            <p className={s.train}>{train.id} - {train.name}</p>

            <div className={s.dateTime}>
                <div>
                    <p className={s.date}>{train.departure.date}</p>
                    <p className={s.date}>{train.arrival.date}</p>
                </div>

                <div>
                    <p>{train.departure.time}</p>
                    <p className={s.onboard}>{train.duration}</p>
                    <p>{train.arrival.time}</p>
                </div>

                <div>
                    <p>{train.departure.station} - {train.departure.code}</p>
                    <p>{train.arrival.station} - {train.arrival.code}</p>
                </div>
            </div>
        </div>

        <div className={s.travellerDetails}>
            <h3>Traveller Details</h3>

            {booking.passengers.map(passenger => (
                <div key={passenger.id}>
                    <p className={s.fullName}>{passenger.fullName}</p>

                    <div className={s.otherDetails}>
                        <p>Booking Status : Confirmed (CNF)</p>
                        <p>Seat/Coach no. : Class {booking.classCode} & Tatkal Quota</p>
                    </div>
                </div>
            ))}

            <div className={s.otherDetails}>
                {booking.extraBaggageCount > 0 && (
                    <p>Extra Baggage: {booking.extraBaggageCount}</p>
                )}

                {booking.meals.map(m => {
                    const meal = meals.find(el => el.id === m.id)
                    return meal ? <p key={m.id}>{meal.name}: {m.qty}</p> : null
                })}
            </div>
        </div>

        <div className={s.email}>
            <p>E-Tickets has been sent to:</p>
            <p>{booking.passengers.map(passenger => passenger.email).join(' ')}</p>
        </div>

        <div className={s.total}>
            <p>Total Fare</p>
            <p>₹{bill.total.toFixed(2)}</p>
        </div>


    </div>
  )
}
