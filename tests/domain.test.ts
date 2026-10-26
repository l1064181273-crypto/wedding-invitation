import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { getCountdown, weddingDate, dateParts } from '../src/utils/date'
import { getGuest, invitationUrl } from '../src/utils/guest'
import { getNavigationUrl } from '../src/utils/map'
import { rsvpService } from '../src/services/rsvp'
import { messagesService } from '../src/services/messages'
import { weddingConfig } from '../src/config/wedding'

const values = new Map<string, string>()
beforeEach(() => {
  values.clear()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value)
      },
    },
  })
  weddingConfig.site.invitationId = `test-${Math.random()}`
})
test('countdown crosses days and clamps after the wedding starts', () => {
  assert.deepEqual(getCountdown(90061000, 0), {
    days: 1,
    hours: 1,
    minutes: 1,
    seconds: 1,
    started: false,
  })
  assert.deepEqual(getCountdown(0, 1), { days: 0, hours: 0, minutes: 0, seconds: 0, started: true })
  assert.equal(weddingDate().toISOString(), '2027-10-04T02:00:00.000Z')
  assert.equal(dateParts().weekday, '星期一')
})
test('guest links round trip Chinese, reserved characters and remove unrelated query data', () => {
  const name = '张先生 & 家人'
  const url = invitationUrl(name, 'https://example.com/invite/?tracking=private#rsvp')
  assert.equal(getGuest(new URL(url).search), name)
  assert.equal(new URL(url).searchParams.size, 1)
  assert.equal(new URL(url).hash, '')
  assert.equal(getGuest('?guest=%00%20张先生%20'), '张先生')
  assert.equal(getGuest('?guest=%E0%A4%A').length > 0, true)
  assert.equal(getGuest(`?guest=${'张'.repeat(100)}`).length, 40)
})
test('map provider coordinate ordering and custom URL validation', () => {
  const amap = new URL(getNavigationUrl())
  assert.equal(
    amap.searchParams.get('to'),
    `${weddingConfig.map.longitude},${weddingConfig.map.latitude},${weddingConfig.wedding.venue}`,
  )
  const tencent = new URL(getNavigationUrl({ ...weddingConfig.map, provider: 'tencent' }))
  assert.equal(
    tencent.searchParams.get('tocoord'),
    `${weddingConfig.map.latitude},${weddingConfig.map.longitude}`,
  )
  assert.equal(
    getNavigationUrl({
      ...weddingConfig.map,
      provider: 'custom',
      customUrl: 'javascript:alert(1)',
    }),
    '#venue',
  )
})
test('RSVP validates, saves, updates and sets absent party size to zero', async () => {
  const input = { name: ' 小满 ', attending: true, guests: 2, phone: '', message: '素食一位' }
  const first = await rsvpService.submit(input)
  assert.equal(first.record.name, '小满')
  assert.equal(first.persisted, true)
  assert.equal((await rsvpService.getLatest())?.guests, 2)
  const update = await rsvpService.submit({ ...input, attending: false })
  assert.equal(update.record.id, first.record.id)
  assert.equal(update.record.guests, 0)
  await assert.rejects(() => rsvpService.submit({ ...input, name: ' ' }))
  await assert.rejects(() => rsvpService.submit({ ...input, guests: 0 }))
  await assert.rejects(() => rsvpService.submit({ ...input, guests: 1.5 }))
  await assert.rejects(() => rsvpService.submit({ ...input, phone: 'invalid' }))
})
test('messages preserve raw text safely, reject whitespace and list newest first', async () => {
  await assert.rejects(() => messagesService.create({ name: '我', content: '  ' }))
  const { message } = await messagesService.create({
    name: '张先生',
    content: '<script>测试</script> 祝福',
  })
  const list = await messagesService.list()
  assert.equal(list[0].id, message.id)
  assert.equal(list[0].content, '<script>测试</script> 祝福')
})
test('storage denied still keeps session data and accurately reports non-persistence', async () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    get: () => {
      throw new Error('blocked')
    },
  })
  const result = await rsvpService.submit({
    name: '访客',
    attending: true,
    guests: 1,
    phone: '',
    message: '',
  })
  assert.equal(result.persisted, false)
  assert.equal((await rsvpService.getLatest())?.name, '访客')
  const { message } = await messagesService.create({ name: '访客', content: '新婚快乐' })
  assert.equal((await messagesService.list())[0].id, message.id)
})
