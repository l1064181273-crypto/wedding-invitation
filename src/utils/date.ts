import { weddingConfig } from '../config/wedding'
export function weddingDate() {
  const { date, time, timezoneOffset } = weddingConfig.wedding
  return new Date(`${date}T${time}:00${timezoneOffset}`)
}
export function dateParts() {
  const { date, time } = weddingConfig.wedding
  // 中午解析纯日期，避免 iOS Date 字符串差异及本机时区影响星期。
  const d = new Date(`${date}T12:00:00+08:00`)
  return {
    year: date.slice(0, 4),
    month: date.slice(5, 7),
    day: date.slice(8, 10),
    weekday: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][d.getUTCDay()],
    chinese: `${Number(date.slice(5, 7))}月${Number(date.slice(8, 10))}日`,
    time,
  }
}
export function getCountdown(target: number, now = Date.now()) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000))
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
    started: now >= target,
  }
}
export const pad = (value: number) => String(value).padStart(2, '0')
export function messageDate(value: string) {
  const date = new Date(value)
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  }).format(date)
}
