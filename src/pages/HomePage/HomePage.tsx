import TicketsSearchForm from '../../components/TicketsSearchForm/TicketsSearchForm'
import s from './HomePage.module.css'



export default function HomePage() {
  return (
    <div className={s.home}>
      <div className={s.wrapper}>
        <div className={s.textBlock}>
          <h1>Let's Find That Ticket</h1>
          <p>before someone else does</p>
        </div>
        <TicketsSearchForm page="homePage"/>
      </div>

    </div>
  )
}
