import s from './Button.module.css'
import { Link } from 'react-router-dom'

interface Props {
    btnText: string,
    width: number,
    height: number,
    fontWeight?: number,
    fontSize?: number,
    route: string,
    onClick?: () => void,
    disabled?: boolean
}

  

export default function Button({ btnText, width, height, fontWeight, fontSize, route, onClick, disabled }: Props) {

  const style = { width: `${width}px`, height: `${height}px`, fontWeight, fontSize };

  if (disabled) {
    return (
      <button type="button" className={s.btn} style={style} disabled>
        { btnText }
      </button>
    )
  }

  return (
    <Link to={route} className={s.link} onClick={onClick}>
      <button type="button" className={s.btn} style={style}>
        { btnText }
      </button>
    </Link>
  )
}
