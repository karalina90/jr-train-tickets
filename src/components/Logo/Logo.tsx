import logoBlack from '../../media/Logo_black.png'
import logoWhite from '../../media/Logo_white.png'
import s from './Logo.module.css'

interface Props {
    page?: string
}

export default function Logo({ page }: Props) {
  return (
    <div className={s.logo}>
        <img src={page ? logoWhite : logoBlack} alt={page ? "Logo white" : "Logo black"} />
        <p>Railway</p>
    </div>

  )
}
