import s from './Terms.module.css'
import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className={s.terms}>
        <Link to="#" className={s.link}>Cancellation Policy</Link>
        <Link to="#" className={s.link}>Terms & Conditions</Link>
        <Link to="#" className={s.link}>Travel Insurance</Link>
    </div>
  )
}
