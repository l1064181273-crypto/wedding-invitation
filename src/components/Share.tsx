import { useCallback, useState } from 'react'
import { Dialog } from './Dialog'
import { Icon } from './Icon'
import { invitationUrl } from '../utils/guest'
import { weddingConfig } from '../config/wedding'
import s from '../styles/site.module.css'
export function Share({ guest }: { guest: string }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(guest)
  const [status, setStatus] = useState('')
  const close = useCallback(() => setOpen(false), [])
  const url = invitationUrl(name)
  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('clipboard unavailable')
      await navigator.clipboard.writeText(url)
      setStatus('邀请链接已复制，发送给你想邀请的人吧。')
    } catch {
      const field = document.querySelector<HTMLInputElement>('#invite-link')
      field?.focus()
      field?.select()
      field?.setSelectionRange(0, url.length)
      setStatus('请长按或手动复制上方链接。微信中也可点击右上角「…」分享。')
    }
  }
  async function share() {
    try {
      if (!navigator.share) {
        await copy()
        return
      }
      await navigator.share({
        title: weddingConfig.share.title,
        text: weddingConfig.share.text,
        url,
      })
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError'))
        setStatus('请复制邀请链接，或使用微信右上角「…」分享。')
    }
  }
  return (
    <>
      <button className={s.shareLink} onClick={() => setOpen(true)}>
        <Icon name="share" />
        <span>分享这份幸福</span>
      </button>
      {open && (
        <Dialog title="分享婚礼邀请" onClose={close}>
          <span className={s.eyebrow}>SHARE THE LOVE</span>
          <h2>一份专属邀请</h2>
          <p className={s.shareIntro}>写上宾客的称呼，把这份幸福送到 TA 手中。</p>
          <div className={s.form}>
            <label>
              宾客称呼 <small>选填</small>
              <input
                value={name}
                maxLength={40}
                placeholder="例如：张先生及家人"
                onChange={(e) => {
                  setName(e.target.value)
                  setStatus('')
                }}
              />
            </label>
            <p className={s.shareGreeting}>
              {name.trim() ? `诚邀 ${name.trim()} 参加我们的婚礼` : weddingConfig.hero.greeting}
            </p>
            <label>
              邀请链接
              <input id="invite-link" readOnly value={url} onFocus={(e) => e.target.select()} />
            </label>
            <button className={s.primaryButton} onClick={copy}>
              <Icon name="copy" />
              复制专属邀请链接
            </button>
            <button className={s.outlineButton} onClick={share}>
              <Icon name="share" />
              分享邀请
            </button>
            <p className={s.formStatus} role="status">
              {status}
            </p>
            <p className={s.mockNote}>微信内请使用右上角「…」发送给朋友或分享到朋友圈。</p>
          </div>
        </Dialog>
      )}
    </>
  )
}
