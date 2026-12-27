import s from './CancelButton.module.css'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../store/hooks';
import { resetBooking } from '../../store/slices/bookingSlice';
import { resetSearch } from '../../store/slices/searchParamsSlice';


export default function CancelButton() {

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleCancel = () => {
        dispatch(resetBooking());
        dispatch(resetSearch());
        navigate('/');
    }

  return (
    <button type="button" className={s.cancelBtn} onClick={handleCancel}>
        Cancel
    </button>
  )
}
