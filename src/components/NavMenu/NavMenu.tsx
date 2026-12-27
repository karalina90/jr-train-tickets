import s from './NavMenu.module.css'
import { Link } from 'react-router-dom'

export default function NavMenu() {
  return (
    <div className={s.menu}>
        <ul>
            <li><Link to="/mobile-app">Mobile App</Link></li>
            <li><Link to="/faqs">FAQs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/sign-up">Sign Up</Link></li>
        </ul>
    </div>
  )
}
