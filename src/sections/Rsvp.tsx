import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { weddingConfig as c } from '../config/wedding'
import { rsvpService } from '../services/rsvp'
import type { RsvpInput, RsvpRecord } from '../services/rsvp'
import { Icon } from '../components/Icon'
import s from '../styles/site.module.css'
export function Rsvp({ guest }: { guest: string }) {
  const [form, setForm] = useState<RsvpInput>({
    name: guest,
    attending: true,
    guests: 1,
    phone: '',
    message: '',
  })
  const [saved, setSaved] = useState<RsvpRecord | null>(null)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    void rsvpService
      .getLatest()
      .then((record) => {
        if (record) {
          setForm(record)
          setSaved(record)
        }
      })
      .catch(() => setError('暂时无法读取已保存的回执，请重新填写。'))
  }, [])
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const { record, persisted } = await rsvpService.submit(form)
      setSaved(record)
      setStatus(
        persisted
          ? '回执已保存在此设备。新人暂未收到，正式赴约请另行联系新人。'
          : '回执暂存于本次页面，浏览器未允许持久保存。正式赴约请另行联系新人。',
      )
    } catch (e) {
      setError(e instanceof Error ? e.message : '保存失败，请稍后重试。')
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className={`${s.rsvp} ${s.section}`} id="rsvp">
      <div className={s.rsvpIntro} data-reveal>
        <span className={s.eyebrow}>KINDLY REPLY · RSVP</span>
        <h2>
          这一天，
          <br />
          希望有你。
        </h2>
        <p>{c.rsvp.note}</p>
        {c.rsvp.deadline && <span className={s.rsvpDeadline}>回执截止 · {c.rsvp.deadline}</span>}
        <div className={s.rsvpSketch}>
          <Icon name="heart" />
          <span>Can't wait to see you.</span>
        </div>
      </div>
      <form className={s.form} onSubmit={submit}>
        <p className={s.mockNote}>体验版 · 回执仅保存在当前浏览器，不会发送给新人</p>
        <label>
          你的姓名 <span>*</span>
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={40}
            placeholder="想在婚礼上怎样称呼你？"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </label>
        <fieldset>
          <legend>
            是否出席 <span>*</span>
          </legend>
          <div className={s.attendance}>
            {[
              { value: true, text: '欣然赴约', sub: '一起见证幸福' },
              { value: false, text: '遥寄祝福', sub: '心意一定到场' },
            ].map((option) => (
              <label
                className={form.attending === option.value ? s.selected : ''}
                key={String(option.value)}
              >
                <input
                  type="radio"
                  name="attending"
                  checked={form.attending === option.value}
                  onChange={() => setForm({ ...form, attending: option.value })}
                />
                <span>
                  {option.text}
                  <small>{option.sub}</small>
                </span>
                <span className={s.radioDot} />
              </label>
            ))}
          </div>
        </fieldset>
        <div className={s.formRow}>
          {form.attending && (
            <label>
              出席人数 <span>*</span>
              <select
                name="guests"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
              >
                {Array.from({ length: c.rsvp.maxGuests }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} 位{i === 0 ? '（仅本人）' : '（含本人）'}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            手机号码 <small>选填</small>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              placeholder="方便我们与你联系"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>
        </div>
        <label>
          捎句话给我们 <small>选填 · 不会公开</small>
          <textarea
            name="message"
            rows={3}
            maxLength={300}
            placeholder="同行家人、饮食偏好，或任何想告诉我们的事…"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </label>
        {error && (
          <p className={s.formError} role="alert">
            {error}
          </p>
        )}
        <button className={s.primaryButton} type="submit" disabled={busy}>
          {busy ? '正在保存…' : saved ? '更新我的回执' : '留下我的回执'}
          <Icon name={saved ? 'check' : 'arrow'} />
        </button>
        <p className={s.formStatus} role="status">
          {status || (saved ? '此设备已留过回执，可以在这里修改。' : '有你在，幸福才更完整。')}
        </p>
      </form>
    </section>
  )
}
