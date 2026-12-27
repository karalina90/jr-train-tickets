import { Navigate } from 'react-router-dom'
import s from './BookedTicketPage.module.css'
import success_logo from './success_logo.png'
import { useAppSelector } from '../../store/hooks'
import Terms from '../../components/Terms/Terms'
import QrBlock from '../../components/QrBlock/QrBlock'
import TicketConfirmationCard from '../../components/TicketConfirmationCard/TicketConfirmationCard'



export default function BookedTicketPage() {

    const booking = useAppSelector(store => store.booking)
    const trainsState = useAppSelector(store => store.trainsSearchResults.trains)

    if (booking.trainId === null) {
        return (
            <div className={s.bookedTicketPage}>
                <p>No booking found</p>
            </div>
        )
    }

    const train = trainsState.find(t => t.id === booking.trainId)

    if (!train) return <Navigate to="/not-found" replace />


    return (
        <div className={s.bookedTicketPage}>
            <div className={s.wrapper}>
                <div className={s.header}>
                    <img src={success_logo} alt="" />
                    <h2>Congratulations!</h2>
                    <h2>You have successfully booked tickets</h2>
                </div>

                <TicketConfirmationCard train={train} />



                <QrBlock />
                <Terms />
            </div>
        </div>
    )
}

