import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { messagesService } from '../services/messages'
import type { Blessing } from '../services/messages'
import { messageDate } from '../utils/date'
import { Icon } from '../components/Icon'
import s from '../styles/site.module.css'
export function Messages({ guest }: { guest: string }) {
  const [messages, setMessages] = useState<Blessing[]>([])
  const [name, setName] = useState(guest)
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [shown, setShown] = useState(3)
  useEffect(() => {
    void messagesService
      .list()
      .then(setMessages)
      .catch(() => setError('祝福暂时无法读取，请稍后重试。'))
  }, [])
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const { message, persisted } = await messagesService.create({ name, content })
      setMessages((all) => [message, ...all])
      setContent('')
      setStatus(
        persisted
          ? '祝福已保存在此设备，接入在线服务后才会同步给新人和其他宾客。'
          : '祝福暂存于本次页面，刷新后可能消失。',
      )
    } catch (e) {
      setError(e instanceof Error ? e.message : '保存失败，请稍后重试。')
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className={`${s.messages} ${s.section}`} id="messages">
      <div className={s.sectionHeading} data-reveal>
        <span className={s.eyebrow}>WORDS WITH LOVE</span>
        <h2>把祝福，留在这里</h2>
        <p>你写下的每一个字，都是我们珍藏的礼物。</p>
      </div>
      <div className={s.messagesLayout}>
        <div className={s.messageList} aria-label="宾客祝福">
          {messages.length ? (
            messages.slice(0, shown).map((message) => (
              <article key={message.id} className={s.messageCard}>
                <div className={s.messageAvatar}>{message.name.slice(0, 1)}</div>
                <div>
                  <div className={s.messageByline}>
                    <h3>{message.name}</h3>
                    <time dateTime={message.createdAt}>{messageDate(message.createdAt)}</time>
                  </div>
                  <p>{message.content}</p>
                </div>
              </article>
            ))
          ) : (
            <p className={s.empty}>第一份祝福，留给温柔的你。</p>
          )}
          {shown < messages.length && (
            <button className={s.textButton} onClick={() => setShown(shown + 6)}>
              查看更多祝福
              <Icon name="down" />
            </button>
          )}
        </div>
        <form className={`${s.form} ${s.messageForm}`} onSubmit={submit}>
          <h3>写一句，关于幸福的话</h3>
          <p className={s.mockNote}>体验版 · 含示例祝福，新增内容仅在本机可见</p>
          <label>
            你的姓名
            <input
              required
              autoComplete="name"
              maxLength={40}
              placeholder="留下你的名字"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            你的祝福
            <textarea
              required
              rows={4}
              maxLength={300}
              placeholder="愿所有美好的事，都发生在你们身上…"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>
          <span className={s.charCount}>{content.length} / 300</span>
          {error && (
            <p role="alert" className={s.formError}>
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className={s.outlineButton}>
            {busy ? '正在保存…' : '送上祝福'}
            <Icon name="heart" />
          </button>
          <p className={s.formStatus} role="status">
            {status}
          </p>
        </form>
      </div>
    </section>
  )
}
