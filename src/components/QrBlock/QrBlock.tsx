import s from './QrBlock.module.css'
import { useAppDispatch } from '../../store/hooks'
import { resetBooking } from '../../store/slices/bookingSlice'
import { resetSearch } from '../../store/slices/searchParamsSlice'
import qr_code from './qr.png'
import Button from '../Button/Button'

export default function QrBlock() {

    const dispatch = useAppDispatch()

  return (
    <div className={s.qrBlock}>
        <img src={qr_code} alt="QR code" />
    
        <div className={s.buttons}>
            <Button 
                btnText='Book another ticket'
                width={295}
                height={60}
                fontWeight={500}
                fontSize={16}
                onClick={() => {
                    dispatch(resetBooking())
                    dispatch(resetSearch())
                }}
                route='/' 
            />

            <Button 
                btnText='Download Ticket'
                width={295}
                height={60}
                fontWeight={500}
                fontSize={16}
                route='/download'
                disabled 
            />
        </div>
    </div>
  )
}
