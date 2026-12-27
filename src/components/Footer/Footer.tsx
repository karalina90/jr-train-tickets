import { Link } from 'react-router-dom'
import s from './Footer.module.css'
import logo_white from '../../media/Logo_white.png'

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div>
        <div className={s.logoBlock}>
          <img src={logo_white} alt="logo" />
          <p>Railway</p>
        </div>
        
        <div className={s.linksBlock}>
          <div>
            <h3>About</h3>
            <Link to='/how' className={s.footerMenu}>How it works</Link>
            <Link to='/featured' className={s.footerMenu}>Featured</Link>
            <Link to='/partnership' className={s.footerMenu}>Partnership</Link>
            <Link to='/business' className={s.footerMenu}>Bussiness Relation</Link>
          </div>

          <div>
            <h3>Community</h3>
            <Link to='/events' className={s.footerMenu}>Events</Link>
            <Link to='/blog' className={s.footerMenu}>Blog</Link>
            <Link to='/podcasts' className={s.footerMenu}>Podcast</Link>
            <Link to='/invite' className={s.footerMenu}>Invite a friend</Link>
          </div>

          <div>
            <h3>Socials</h3>
            <Link to='/discord' className={s.footerMenu}>Discord</Link>
            <Link to='/instagram' className={s.footerMenu}>Instagram</Link>
            <Link to='/twitter' className={s.footerMenu}>Twitter</Link>
            <Link to='/facebook' className={s.footerMenu}>Facebook</Link>
          </div>

        </div>
      </div>

      <p>©2025 RailWay.  All rights reserved</p>
      
    </footer>
  )
}
