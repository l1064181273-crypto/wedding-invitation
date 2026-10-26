import { useEffect, useState } from 'react'
import { weddingConfig as c } from '../config/wedding'
import { Photo } from '../components/Photo'
import { Icon } from '../components/Icon'
import { dateParts, getCountdown, pad, weddingDate } from '../utils/date'
import { getNavigationUrl } from '../utils/map'
import s from '../styles/site.module.css'
const d = dateParts()
export function Hero({ guest }: { guest: string }) {
  return (
    <section
      className={`${s.hero} ${c.hero.titlePosition === 'bottom' ? s.heroBottomTitle : ''}`}
      id="home"
      aria-label="婚礼邀请封面"
    >
      <Photo
        src={c.hero.image}
        alt={`${c.couple.groom.name}与${c.couple.bride.name}的婚礼封面`}
        className={s.heroImage}
        eager
        style={{ objectPosition: c.hero.position }}
      />
      <div className={s.heroShade} />
      <div className={s.heroTitle}>
        <span className={s.heroEyebrow}>THE WEDDING OF</span>
        <h1>
          {c.couple.groom.name}
          <em>&</em>
          {c.couple.bride.name}
        </h1>
        <p>Wedding Invitation</p>
        <div className={s.heroRule} />
        <span className={s.heroTagline}>{c.hero.eyebrow}</span>
      </div>
      <span className={s.heroVertical}>{c.hero.verticalText}</span>
      <div className={s.heroBottom}>
        <div className={s.heroDate}>
          {d.year}
          <span> / </span>
          {d.month}
          <span> / </span>
          {d.day}
          <small>
            {d.weekday} · {c.wedding.city}
          </small>
        </div>
        <a href="#opening" className={s.scrollHint}>
          <span>向下，走进我们的故事</span>
          <Icon name="down" />
        </a>
      </div>
      <div className={s.guestGreeting}>
        {guest ? (
          <>
            诚邀 <strong>{guest}</strong> 参加我们的婚礼
          </>
        ) : (
          c.hero.greeting
        )}
        <span>WITH LOVE, FOR YOU</span>
      </div>
    </section>
  )
}
export function Opening() {
  return (
    <section className={`${s.opening} ${s.section}`} id="opening" data-reveal>
      <div className={s.leafMark}>
        <svg
          width="42"
          height="58"
          viewBox="0 0 42 58"
          fill="none"
          stroke="currentColor"
          strokeWidth=".8"
          aria-hidden="true"
        >
          <path d="M21 56C19 39 22 22 31 3M23 32C7 33 5 21 6 14c12 0 18 8 17 18Zm4-13C16 16 19 6 23 1c9 3 10 11 4 18ZM21 45C7 49 1 38 2 31c11-3 19 4 19 14Zm3-10c14 1 16-8 16-15-10-1-17 4-16 15Z" />
        </svg>
      </div>
      <span className={s.eyebrow}>DEAR FAMILY & FRIENDS</span>
      <h2>{c.opening.title}</h2>
      <div className={s.openingCopy}>
        {c.opening.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <p className={s.openingNote}>{c.opening.note}</p>
      <span className={s.handwritten}>Better together.</span>
    </section>
  )
}
export function Couple() {
  return (
    <section className={s.couple} data-reveal aria-label="新人信息">
      <div className={s.person}>
        {c.couple.groom.photo && <Photo src={c.couple.groom.photo} alt="新郎" />}
        <span className={s.eyebrow}>THE GROOM · 新郎</span>
        <h3>{c.couple.groom.name}</h3>
        <span className={s.personEnglish}>{c.couple.groom.englishName}</span>
        <p>{c.couple.groom.introduction}</p>
      </div>
      <span className={s.coupleAnd}>&</span>
      <div className={s.person}>
        {c.couple.bride.photo && <Photo src={c.couple.bride.photo} alt="新娘" />}
        <span className={s.eyebrow}>THE BRIDE · 新娘</span>
        <h3>{c.couple.bride.name}</h3>
        <span className={s.personEnglish}>{c.couple.bride.englishName}</span>
        <p>{c.couple.bride.introduction}</p>
      </div>
    </section>
  )
}
export function Countdown() {
  const target = weddingDate().getTime()
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const count = getCountdown(target, now)
  const ended = now >= target + c.wedding.durationHours * 3600000
  return (
    <section className={s.countdown} data-reveal aria-label="婚礼倒计时">
      <span className={s.eyebrow}>COUNTING DOWN TO FOREVER</span>
      <h2>
        {count.started
          ? ended
            ? c.countdown.endedText
            : c.countdown.startedText
          : c.countdown.title}
      </h2>
      {!count.started && (
        <>
          <p className={s.countdownLabel}>距离我们的婚礼还有</p>
          <div className={s.countdownNumbers}>
            {[
              [count.days, '天'],
              [count.hours, '小时'],
              [count.minutes, '分钟'],
              [count.seconds, '秒'],
            ].map(([value, unit]) => (
              <div key={unit}>
                <span>{pad(Number(value))}</span>
                <small>{unit}</small>
              </div>
            ))}
          </div>
        </>
      )}
      <p className={s.countdownFoot}>
        {d.year}.{d.month}.{d.day} · {d.time} <span>我们，不见不散</span>
      </p>
    </section>
  )
}
export function Story() {
  return (
    <section className={`${s.story} ${s.section}`} id="story">
      <div className={s.sectionHeading} data-reveal>
        <span className={s.eyebrow}>OUR STORY</span>
        <h2>从此，我们</h2>
        <p>所有的刚刚好，都是因为你。</p>
      </div>
      <div className={s.storyLayout}>
        <div className={s.storyPhoto} data-reveal>
          <Photo src={c.gallery[0]?.src ?? c.hero.image} alt="我们的故事" />
          <span className={s.storyPhotoNote}>
            Every love story is beautiful.
            <br />
            Ours is my favorite.
          </span>
        </div>
        <ol className={s.timeline}>
          {c.story.map((event, i) => (
            <li key={`${event.date}-${i}`} data-reveal>
              <span className={s.storyDate}>{event.date}</span>
              <div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
export function Venue() {
  return (
    <section className={`${s.venue} ${s.section}`} id="venue">
      <div className={s.sectionHeading} data-reveal>
        <span className={s.eyebrow}>THE WEDDING DAY</span>
        <h2>良辰，吉日，与你</h2>
        <p>为这一天，留一个位置给你。</p>
      </div>
      <div className={s.venueLayout} data-reveal>
        <div className={s.dateCard}>
          <span>{d.year}</span>
          <strong>
            {d.month}
            <em>/</em>
            {d.day}
          </strong>
          <p>
            {d.weekday} · {d.time}
          </p>
          <div className={s.dateCardLine} />
          <span className={s.eyebrow}>SAVE THE DATE</span>
        </div>
        <div className={s.venueInfo}>
          <span className={s.eyebrow}>THE VENUE · 婚礼地点</span>
          <h3>{c.wedding.venue}</h3>
          <p className={s.hall}>{c.wedding.hall}</p>
          <p className={s.address}>
            <Icon name="pin" />
            {c.wedding.address}
          </p>
          <p className={s.transport}>{c.map.transportNote}</p>
          <a className={s.primaryButton} href={getNavigationUrl()} target="_blank" rel="noreferrer">
            <Icon name="pin" />
            导航前往
            <Icon name="arrow" />
          </a>
          <small className={s.mapNote}>
            打开{c.map.provider === 'tencent' ? '腾讯' : c.map.provider === 'amap' ? '高德' : ''}
            地图查看路线
          </small>
        </div>
      </div>
    </section>
  )
}
export function Schedule() {
  return (
    <section className={`${s.schedule} ${s.section}`} data-reveal>
      <div className={s.sectionHeading}>
        <span className={s.eyebrow}>THE CELEBRATION</span>
        <h2>把这一天，慢慢过</h2>
      </div>
      <ol className={s.scheduleList}>
        {c.schedule.map((event) => (
          <li key={event.time}>
            <span className={s.scheduleIcon}>
              <Icon name={event.icon} />
            </span>
            <time>{event.time}</time>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
export function Gift() {
  if (!c.gift.enabled) return null
  return (
    <section className={`${s.gift} ${s.section}`} data-reveal>
      <span className={s.eyebrow}>WITH GRATITUDE</span>
      <h2>{c.gift.title}</h2>
      <p>{c.gift.note}</p>
      <div className={s.giftQrs}>
        {c.gift.wechatQr && (
          <figure>
            <Photo src={c.gift.wechatQr} alt="微信礼金二维码" />
            <figcaption>微信</figcaption>
          </figure>
        )}
        {c.gift.alipayQr && (
          <figure>
            <Photo src={c.gift.alipayQr} alt="支付宝礼金二维码" />
            <figcaption>支付宝</figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
export function Ending() {
  return (
    <footer className={s.ending}>
      <Photo
        src={c.ending.image}
        alt="我们的幸福旅程"
        style={{ objectPosition: c.ending.position }}
      />
      <div className={s.endingShade} />
      <div className={s.endingText}>
        <span className={s.eyebrow}>THE BEGINNING OF FOREVER</span>
        <h2>{c.ending.text}</h2>
        <p>
          {c.couple.groom.name}
          <em>&</em>
          {c.couple.bride.name}
        </p>
        <span>
          {d.year}.{d.month}.{d.day}
        </span>
        <small>{c.ending.subtitle}</small>
      </div>
      <a href="#home" className={s.backTop}>
        回到故事的开始 ↑
      </a>
    </footer>
  )
}
