import { useEffect } from 'react'
import { weddingConfig as c } from './config/wedding'
import {
  Hero,
  Opening,
  Couple,
  Countdown,
  Story,
  Venue,
  Schedule,
  Gift,
  Ending,
} from './sections/InvitationSections'
import { Gallery } from './sections/Gallery'
import { Rsvp } from './sections/Rsvp'
import { Messages } from './sections/Messages'
import { Music } from './components/Music'
import { Share } from './components/Share'
import { useReveal } from './hooks/useReveal'
import { getGuest } from './utils/guest'
import { Icon } from './components/Icon'
import s from './styles/site.module.css'
const guest = getGuest()
export default function App() {
  useReveal()
  useEffect(() => {
    document.title = c.site.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.site.description)
  }, [])
  return (
    <>
      <a className="skip-link" href="#opening">
        跳到请柬正文
      </a>
      <header className={s.header}>
        <a className={s.brand} href="#home">
          <span>
            {c.couple.groom.name.slice(1)}
            <i> & </i>
            {c.couple.bride.name.slice(1)}
          </span>
          <small>OUR WEDDING INVITATION</small>
        </a>
        <nav className={s.desktopNav} aria-label="页面导航">
          <a href="#story">我们的故事</a>
          <a href="#gallery">幸福影像</a>
          <a href="#venue">婚礼之约</a>
          {c.rsvp.enabled && (
            <a href="#rsvp">
              赴约回执
              <Icon name="arrow" />
            </a>
          )}
        </nav>
        {c.music.enabled && <Music />}
      </header>
      <main className={s.main}>
        <Hero guest={guest} />
        <Opening />
        <Couple />
        <Countdown />
        <Story />
        <Gallery />
        <Venue />
        <Schedule />
        {c.rsvp.enabled && <Rsvp guest={guest} />}
        {c.messages.enabled && <Messages guest={guest} />}
        <Gift />
        <div className={s.shareSection}>
          <span>一份邀请，一生珍藏。</span>
          <Share guest={guest} />
        </div>
        <Ending />
      </main>
      <nav className={s.mobileNav} aria-label="快捷导航">
        <a href="#gallery">
          <Icon name="heart" />
          幸福影像
        </a>
        <a href="#venue">
          <Icon name="pin" />
          婚礼地点
        </a>
        {c.rsvp.enabled ? (
          <a href="#rsvp" className={s.mobileRsvp}>
            我要赴约
            <Icon name="arrow" />
          </a>
        ) : c.messages.enabled ? (
          <a href="#messages" className={s.mobileRsvp}>
            送上祝福
            <Icon name="arrow" />
          </a>
        ) : (
          <a href="#home" className={s.mobileRsvp}>
            回到封面
            <Icon name="arrow" />
          </a>
        )}
      </nav>
    </>
  )
}
