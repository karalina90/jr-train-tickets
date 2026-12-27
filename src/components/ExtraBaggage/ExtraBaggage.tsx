import s from './ExtraBaggage.module.css'
import { useAppDispatch } from '../../store/hooks';
import { addExtraBaggage } from '../../store/slices/bookingSlice';

export default function ExtraBaggage() {

    const dispatch = useAppDispatch();
    
  return (
    <div className={s.extraBaggage}>
        <p>Extra Baggage</p>
        <button type="button" onClick={() => dispatch(addExtraBaggage())}>Add to Ticket</button>
    </div>
  )
}
