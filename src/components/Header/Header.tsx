import NavMenu from '../NavMenu/NavMenu'
import Logo from '../Logo/Logo'
import s from './Header.module.css'

interface Props {
    page?: string
}

export default function Header({ page }: Props) {
  return (
    <header className={page ? s[page] : s.allPages}>
        <Logo page={page} />
        <NavMenu />
    </header>
  )
}
