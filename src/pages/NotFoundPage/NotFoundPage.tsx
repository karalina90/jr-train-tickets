import s from './NotFoundPage.module.css'
import ghost_icon from './ghost_icon.png'
import Button from '../../components/Button/Button'

export default function NotFoundPage() {
  return (
    <div className={s.error404}>
      <img src={ghost_icon} alt="404" />
      <p>Boo! Page missing!</p>
      <p>Whoops! This page must be a ghost - it's not here!</p>
      <Button btnText="Find shelter" width={200} height={52} fontSize={18} fontWeight={700} route={"/"} />
    </div>
  )
}


