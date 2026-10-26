import { weddingConfig } from '../config/wedding'
import { createId, readLocal, writeLocal } from './storage'
export interface RsvpInput {
  name: string
  attending: boolean
  guests: number
  phone: string
  message: string
}
export interface RsvpRecord extends RsvpInput {
  id: string
  createdAt: string
}
export interface RsvpService {
  submit(input: RsvpInput): Promise<{ record: RsvpRecord; persisted: boolean }>
  getLatest(): Promise<RsvpRecord | null>
}
// 仅在此处替换为 Supabase / fetch / Serverless 实现。组件只依赖此接口。
export const rsvpService: RsvpService = {
  async submit(input) {
    if (!input.name.trim() || input.name.trim().length > 40)
      throw new Error('请填写40字以内的姓名。')
    if (input.phone && !/^\+?[\d\s-]{6,20}$/.test(input.phone))
      throw new Error('请检查手机号，或留空。')
    if (
      input.attending &&
      (!Number.isInteger(input.guests) ||
        input.guests < 1 ||
        input.guests > weddingConfig.rsvp.maxGuests)
    )
      throw new Error('请选择有效的出席人数。')
    if (input.message.length > 300) throw new Error('留言请控制在300字以内。')
    const previous = readLocal<RsvpRecord | null>('rsvp', null)
    const record = {
      ...input,
      name: input.name.trim(),
      guests: input.attending ? input.guests : 0,
      id: previous?.id ?? createId(),
      createdAt: new Date().toISOString(),
    }
    const { persisted } = writeLocal('rsvp', record)
    return { record, persisted }
  },
  async getLatest() {
    return readLocal<RsvpRecord | null>('rsvp', null)
  },
}
