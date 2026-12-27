import s from './AdBlock.module.css'
import { Link } from 'react-router-dom'

export default function AdBlock() {
  return (
    <div className={s.adBlock}>
        <div className={s.adCards}>
            <Link to='/ad-holidays' className={`${s.adCard} ${s.adCardOcean}`}> {'Planning your holidays  >'}</Link>
            
            <Link to='/ad-trains' className={`${s.adCard} ${s.adCardTrain}`}> {'Train tourism packages  >'}</Link>
        </div>

        <p className={s.adText}>Our trains don't just transport people, they transport emotions and stories! From the mountains of Darjeeling to the beaches of Goa, we connect more than just stations. As Raj Koothrappali would say, "In India, we don't just ride trains, we experience cosmic journeys with occasional cow delays." Book now and embrace the colorful chaos!</p>
    </div>
  )
}
