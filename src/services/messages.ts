import { weddingConfig } from '../config/wedding'
import { createId, readLocal, writeLocal } from './storage'
export interface Blessing {
  id: string
  name: string
  content: string
  createdAt: string
}
export interface MessagesService {
  list(): Promise<Blessing[]>
  create(input: {
    name: string
    content: string
  }): Promise<{ message: Blessing; persisted: boolean }>
}
export const messagesService: MessagesService = {
  async list() {
    return [...readLocal<Blessing[]>('messages', []), ...weddingConfig.messages.initial].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    )
  },
  async create(input) {
    const name = input.name.trim(),
      content = input.content.trim()
    if (!name || name.length > 40) throw new Error('请填写40字以内的姓名。')
    if (!content || content.length > 300) throw new Error('请填写1至300字的祝福。')
    const message = { id: createId(), name, content, createdAt: new Date().toISOString() }
    const { persisted } = writeLocal(
      'messages',
      [message, ...readLocal<Blessing[]>('messages', [])].slice(0, 200),
    )
    return { message, persisted }
  },
}
