// Optional browser QA. Install Playwright separately: npm install --no-save playwright
// npx playwright install chromium; node scripts/verify-browser.cjs
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const path = require('node:path')
const base = process.env.PREVIEW_URL || 'http://localhost:5173'
const output = path.resolve('docs/qa')
;(async () => {
  await fs.mkdir(output, { recursive: true })
  const browser = await chromium.launch({ headless: true })
  const report = { engine: 'Chromium', widths: [], interactions: [], errors: [] }
  try {
    for (const width of [375, 390, 430]) {
      const context = await browser.newContext({
        viewport: { width, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 1,
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 MicroMessenger/8.0.40',
      })
      const page = await context.newPage()
      const requests = []
      page.on('request', (request) => requests.push(request.url()))
      page.on('pageerror', (e) => report.errors.push(e.message))
      await page.goto(`${base}/?guest=${encodeURIComponent('张先生')}`, {
        waitUntil: 'networkidle',
      })
      assert.equal(
        requests.some((url) => url.includes('/music/')),
        false,
        'Audio must not load before a gesture',
      )
      assert.ok(await page.getByText('诚邀', { exact: false }).first().textContent())
      assert.equal(await page.locator('h1').count(), 1)
      assert.match(await page.locator('h1').textContent(), /李浩楠.*杨艳艳/)
      await page.getByText('2027', { exact: true }).first().waitFor()
      assert.ok(await page.locator('main').getByText('张先生', { exact: true }).count())
      // Scroll through page to activate lazy images and reveal transitions.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 650) {
          window.scrollTo({ top: y, behavior: 'instant' })
          await new Promise((r) => setTimeout(r, 70))
        }
        window.scrollTo({ top: 0, behavior: 'instant' })
      })
      await page.waitForTimeout(1000)
      assert.equal(
        await page.locator('.will-reveal').count(),
        0,
        'All scrolled sections must reveal',
      )
      const ratios = await page.locator('#gallery img').evaluateAll((images) =>
        images.map((img) => {
          const r = img.getBoundingClientRect()
          return r.width / r.height
        }),
      )
      assert.ok(
        ratios.every((ratio) => ratio > 0.65 && ratio < 0.9),
        `Bad gallery proportions: ${ratios}`,
      )
      const layout = await page.evaluate(() => ({
        viewport: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        broken: [...document.images]
          .filter((img) => img.complete && !img.naturalWidth)
          .map((img) => img.src),
        overflow: [...document.querySelectorAll('main *')]
          .filter((el) => {
            const r = el.getBoundingClientRect()
            return r.width && (r.left < -1 || r.right > innerWidth + 1)
          })
          .map((el) => el.tagName + '.' + el.className),
      }))
      assert.equal(
        layout.scrollWidth,
        width,
        `Overflow at ${width}: ${JSON.stringify(layout.overflow)}`,
      )
      assert.equal(layout.broken.length, 0, `Broken images: ${layout.broken}`)
      assert.equal(layout.overflow.length, 0, `Elements outside viewport: ${layout.overflow}`)
      report.widths.push({ width, ...layout })
      await page.screenshot({ path: path.join(output, `mobile-${width}.png`), fullPage: true })
      await page.screenshot({ path: path.join(output, `hero-${width}.png`) })
      if (width === 390) {
        await page.getByRole('button', { name: /查看照片 1：/ }).click()
        await assert.equal(await page.getByRole('dialog').count(), 1)
        await page.getByRole('button', { name: '下一张', exact: true }).click()
        await assert.match(await page.getByRole('dialog').textContent(), /02/)
        // Native touch swipe event sequence.
        const image = page.locator('[role="dialog"] img')
        await image.dispatchEvent('touchstart', {
          touches: [{ identifier: 1, clientX: 280, clientY: 400 }],
        })
        await image.dispatchEvent('touchend', {
          changedTouches: [{ identifier: 1, clientX: 90, clientY: 405 }],
        })
        await assert.match(await page.getByRole('dialog').textContent(), /03/)
        await page.keyboard.press('Escape')
        assert.equal(await page.getByRole('dialog').count(), 0)
        await page.getByRole('button', { name: /翻阅完整相册/ }).click()
        assert.equal(await page.getByRole('button', { name: /查看照片/ }).count(), 12)
        report.interactions.push('gallery: open, next, touch swipe, Escape, expand 12 images')
        const form = page.locator('#rsvp form')
        await form.locator('[name=name]').fill('张先生')
        await form.locator('[name=guests]').selectOption('3')
        await form.locator('[name=phone]').fill('13800138000')
        await form.locator('[name=message]').fill('一位素食，谢谢！')
        await form.getByRole('button', { name: '留下我的回执' }).click()
        await page.getByText('回执已保存在此设备。新人暂未收到', { exact: false }).waitFor()
        await page.reload({ waitUntil: 'networkidle' })
        assert.equal(await form.locator('[name=name]').inputValue(), '张先生')
        assert.equal(await form.locator('[name=guests]').inputValue(), '3')
        await form.getByText('遥寄祝福').click()
        assert.equal(await form.locator('[name=guests]').count(), 0)
        await form.getByRole('button', { name: '更新我的回执' }).click()
        report.interactions.push(
          'RSVP: prefilled guest, submit, reload persistence, decline/update',
        )
        const msg = page.locator('#messages form')
        await msg.locator('input').fill('测试宾客')
        await msg.locator('textarea').fill('新婚快乐！<img src=x onerror=alert(1)>')
        await msg.getByRole('button', { name: '送上祝福' }).click()
        await page.getByText('新婚快乐！<img src=x onerror=alert(1)>', { exact: true }).waitFor()
        assert.equal(await page.locator('#messages article img').count(), 0)
        report.interactions.push('messages: create, safe text rendering')
        await page.getByRole('button', { name: '分享这份幸福' }).click()
        const dialog = page.getByRole('dialog')
        await dialog.locator('input').first().fill('李女士 & 家人')
        const inviteUrl = new URL(await dialog.locator('#invite-link').inputValue())
        assert.equal(inviteUrl.searchParams.get('guest'), '李女士 & 家人')
        await dialog.getByRole('button', { name: '关闭', exact: true }).click()
        report.interactions.push('share: encoded personalized URL')
        const nav = new URL(await page.getByRole('link', { name: '导航前往' }).getAttribute('href'))
        assert.equal(nav.hostname, 'uri.amap.com')
        const music = page.locator('audio')
        if (await music.count()) {
          await page.getByRole('button', { name: /背景音乐/ }).click()
          await page.waitForTimeout(300)
          const audio = await music.evaluate((el) => ({
            ready: el.readyState,
            error: el.error?.code ?? null,
          }))
          assert.equal(audio.error, null)
          assert.ok(audio.ready >= 2, 'Local audio must actually decode')
          if (!(await music.evaluate((el) => el.paused)))
            await page.getByRole('button', { name: '暂停背景音乐' }).click()
          await page.locator('h1').click()
          assert.equal(await music.evaluate((el) => el.paused), true)
          report.interactions.push('AMap external route; local audio decodes')
        } else {
          await page.getByRole('button', { name: '背景音乐准备中' }).click()
          await page.getByRole('dialog').getByText('这，就是爱 · 张杰', { exact: true }).waitFor()
          assert.equal(
            await page.getByRole('dialog').getByRole('link', { name: '在 QQ 音乐打开' }).count(),
            1,
          )
          await page.getByRole('dialog').getByRole('button', { name: '关闭', exact: true }).click()
          report.interactions.push(
            'AMap route configured; chosen song shown; background audio pending source',
          )
        }
      }
      await context.close()
    }
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
    await desktop.goto(base, { waitUntil: 'networkidle' })
    assert.equal(await desktop.evaluate(() => document.documentElement.scrollWidth), 1440)
    await desktop.screenshot({ path: path.join(output, 'desktop.png') })
    assert.equal(report.errors.length, 0)
    await fs.writeFile(path.join(output, 'report.json'), JSON.stringify(report, null, 2))
    console.log(JSON.stringify(report, null, 2))
  } finally {
    await browser.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
