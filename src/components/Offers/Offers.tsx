import s from './Offers.module.css'
import offers_icon from './offers_icon.png'
import { offers } from '../../store/data/offers.ts'
import { useAppDispatch } from '../../store/hooks';
import { applyOffer } from '../../store/slices/bookingSlice';



export default function Offers() {

    const dispatch = useAppDispatch();

  return (
    <div className={s.offers}>
        <svg className={s.dashBorder} aria-hidden="true">
            <rect />
        </svg>

        <h3>Offers</h3>

        {offers.map(el => (
            <div key={el.id} className={s.offerRow}>
                <div>
                    <img src={offers_icon} alt=""/>
                    <p>{el.discount} | Use code {el.code}</p>
                </div>

                <button type='button' onClick={() => dispatch(applyOffer(el.code))}>Apply</button>
            </div>
        ))}
      

    </div>
  )
}
