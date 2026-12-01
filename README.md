# 浩楠与艳艳 · 中文移动端婚礼请柬

李浩楠与杨艳艳的婚礼邀请，婚期为2027年10月4日上午10:00，地点为洛阳栾川清河居度假酒店。

一份以婚纱摄影画册为灵感的私人婚礼网站。React + TypeScript + Vite，CSS Modules，移动端优先。以雾白、鼠尾草绿、宋体标题和留白呈现中文婚礼；没有 Bootstrap、地图 SDK、远程字体或后端依赖。

接手开发请先读 [完整交接说明](HANDOFF.md)；可直接发给接手 AI 的指令见 [HANDOFF_PROMPT.md](HANDOFF_PROMPT.md)。

> 新人姓名、婚期、开场时间和酒店位置已按本人资料更新；照片是国内摄影作品的临时网图，宴会厅名称及签到/开宴时间仍待确认。RSVP 和祝福为本地 Mock：数据只在填写者当前浏览器保存，不会发给新人，不会在其他宾客之间同步。正式收集回执前，请接入在线服务。

## 1. 安装与启动

需要 Node.js **20.19+ 或 22.12+**（推荐 Node.js 24）和 npm。

```bash
cd wedding-invitation
npm install
npm run dev
```

打开终端打印的地址，通常为 [http://localhost:5173](http://localhost:5173)。手机与电脑连接同一局域网后，可访问终端中的 Network 地址；电脑防火墙需允许连接。

```bash
npm run typecheck  # TypeScript 严格类型检查
npm test           # 倒计时、邀请链接、地图、Mock 服务及存储降级测试
npm run build      # 类型检查 + 生产打包，输出 dist/
npm run preview    # 预览生产包，通常为 http://localhost:4173
npm run format     # 格式化源码
```

`npm run preview` 供本地验收使用。正式部署上传 `dist/`，不需要运行 Node 服务。

## 2. 主要目录

```text
wedding-invitation/
├── public/
│   ├── images/
│   │   ├── hero/            # cover-user.webp（用户首图）、ending.webp
│   │   ├── gallery/         # 相册大图、*-thumb.webp 小图
│   │   └── couple/          # 可选新人个人照
│   ├── music/              # 用户提供的《这，就是爱》MP3
│   └── favicon.svg
├── src/
│   ├── config/wedding.ts   # 集中修改婚礼内容与功能开关
│   ├── components/         # 图标、图片、弹窗、音乐、分享
│   ├── sections/           # 请柬各章节、Gallery、RSVP、留言
│   ├── services/
│   │   ├── rsvp.ts         # 回执接口与本地实现
│   │   ├── messages.ts     # 祝福接口与本地实现
│   │   └── storage.ts      # 存储隔离与禁用存储降级
│   ├── hooks/useReveal.ts  # IntersectionObserver 滚动显现
│   ├── utils/              # 日期、guest 参数、地图 URL
│   ├── styles/             # 全局设计变量 + CSS Modules
│   ├── App.tsx
│   └── main.tsx
├── tests/domain.test.ts
├── scripts/                # 素材辅助脚本、可选浏览器验收脚本
├── docs/                   # 资源来源、验收记录及截图
├── index.html
├── vite.config.ts          # 兼容性目标、配置驱动的页面分享元信息
├── package-lock.json
└── LICENSE
```

## 3. 修改新人姓名和文案

大部分定制只需要修改 `src/config/wedding.ts`，不需要改 React 组件。

```ts
couple: {
  groom: {
    name: '李浩楠',
    englishName: 'HAONAN LI',
    introduction: '你的介绍，支持换行。',
    // photo: '/images/couple/groom.jpg', // 选填，不填就不展示个人照
  },
  bride: {
    name: '杨艳艳',
    englishName: 'YANYAN YANG',
    introduction: '你的介绍。',
  },
},
```

同时修改 `site.title`、`site.description`、`share.title`、`share.text`。页面标题、描述及 Open Graph 元信息由 Vite 从此配置生成。`opening` 控制开场文案，`story` 是恋爱时间线，`schedule` 是流程，`ending` 是结尾照片和文字。

`\n` 表示换行。个人照可选；时间线和相册可以直接增删数组项目。更换为另一场婚礼时修改 `site.invitationId`，避免沿用同一浏览器里的旧 Mock 数据。

## 4. 修改日期、酒店和地址

```ts
wedding: {
  date: '2027-10-04',
  time: '10:00',
  timezoneOffset: '+08:00', // 中国标准时间，使用 ISO 8601 格式
  durationHours: 5,        // 用于区分「婚礼进行中」和「礼成」
  venue: '清河居度假酒店',
  hall: '宴会厅名称待确认',
  address: '河南省洛阳市栾川县鸾州大道与长春路交叉口向西50米路南',
  city: '洛阳 · 栾川',
},
```

日期显示、星期、封面日期、倒计时和结尾日期自动更新。到达开场时间后显示 `countdown.startedText`；经过 `durationHours` 后显示 `countdown.endedText`。同时更新 `rsvp.deadline` 与 `rsvp.note`。

地图配置独立，不加载地图 SDK，也不需要 API Key：

```ts
map: {
  provider: 'amap',       // 'amap' | 'tencent' | 'custom'
  longitude: 111.61287948489188,
  latitude: 33.775489894725155,
  customUrl: '',          // provider 为 custom 时填完整 HTTPS 地图分享链接
  transportNote: '地铁、停车等说明。',
},
```

**更换地址时要同时核对经纬度**，使用高德/腾讯的 GCJ-02 坐标。示例坐标仅供演示，请按真实酒店入口复核。高德参数采用「经度,纬度」，腾讯采用「纬度,经度」，转换已封装在 `src/utils/map.ts`。也可选择 `custom`，填入酒店在地图上的官方分享链接。

默认打开高德 Web 路线页，不强制调起 App。微信可能限制唤起外部 App，Web 路线仍可使用；是否能直接打开地图 App 取决于微信和设备设置。[高德 URI 路径规划文档](https://lbs.amap.com/api/uri-api/guide/travel/route)。

## 5. 替换婚纱照

1. 把照片放进 `public/images/`，建议文件名使用英文、数字与短横线。
2. 在配置中填写以 `/images/` 开头的路径；路径中不包含 `public`。
3. 封面修改 `hero.image`，结尾修改 `ending.image`。
4. 相册修改 `gallery` 数组，建议 **10～30 张**。

```ts
hero: {
  image: '/images/hero/cover.jpg',
  position: 'center 60%', // 调整主体在封面中的位置
  eyebrow: 'FROM OUR FIRST HELLO TO FOREVER',
  verticalText: '从玫瑰庄园的初见 · 到余生的每一天',
  greeting: '诚邀你，与我们一起见证幸福',
},
gallery: [
  {
    src: '/images/gallery/01.jpg',
    thumbnail: '/images/gallery/01-small.jpg', // 可选，省流量；不填则用 src
    alt: '海边夕阳下的我们',
    width: 1200,  // 原图的真实像素尺寸
    height: 1800,
    position: 'center', // 可选，调整画册缩略图裁切位置
  },
],
```

相册采用错落的画册布局。缩略图会按版式裁切，不会拉伸；大图完整显示，可左右滑动、点击箭头或用键盘方向键切换，按 Escape 关闭。默认展示前6张，可展开全部照片。相册浏览器只预载相邻两张大图。

建议大图长边 1200～1800px、单张 100～400KB，缩略图宽度约560px、单张20～80KB，优先 WebP/JPEG。不要直接上传几十MB的摄影原片。首屏图优先加载，其他图片使用原生懒加载；图片失效时会显示文字占位。

当前使用进部摄影公开样片组的12张森系婚纱网图，仅作本地初版版式预览，不是新人本人照片。照片来源和使用状态见 `docs/ASSETS.md`；正式请柬请替换为自己的照片。

## 6. 更换或关闭背景音乐

把你有权使用的音乐放进 `public/music/`，修改：

```ts
music: {
  enabled: true,                 // false：隐藏音乐功能
  src: '/music/zhe-jiu-shi-ai.mp3',      // 用户提供的 MP3，已接入
  title: '这，就是爱 · 张杰',
  volume: 0.3,
  playOnFirstInteraction: true,   // false：只在点击音乐按钮后播放
},
```

页面不会在加载时强制自动播放。在首次触摸/点击页面后尝试播放；若浏览器拦截，宾客可以点右上角音乐按钮。手动暂停后不会被下一次页面点击重新打开。音频 `preload="none"`，点击前不下载音乐。iOS 的媒体音量可能受系统控制。

已接入用户提供的张杰《这，就是爱》MP3，文件为 `public/music/zhe-jiu-shi-ai.mp3`（约4.5MB），按原文件复制，未转码。原始标签为张杰《这就是爱》，专辑《听！我们的歌》。音乐与照片均本地托管，无第三方音频直链依赖。当前音量为0.3，首次点击后尝试播放，支持暂停和循环。详见 `public/music/README.md`。音乐平台网页分享链接不能直接用作音频URL。

## 7. 关闭 RSVP、祝福或礼金

在 `wedding.ts` 修改开关即可，相关导航也会相应调整：

```ts
rsvp: {
  enabled: false,
  maxGuests: 10,
  deadline: '',
  note: '请提前告诉我们是否出席。',
},
messages: {
  enabled: false,
  initial: [],
},
gift: {
  enabled: false, // 默认关闭
  title: '心意，已收到',
  note: '你的到来，就是最好的礼物。',
  wechatQr: '',
  alipayQr: '',
},
```

需要礼金功能时，改为 `enabled: true`，把**真实微信/支付宝二维码图片**放进 `public/images/`，填写对应路径。没有提供的二维码不会显示；本项目没有支付接口或微信支付。

## 8. Mock 数据与后续后端接入

- `src/services/rsvp.ts` 暴露 `RsvpService`，提供 `submit` 和 `getLatest`。重复提交会更新当前设备的回执；选择不出席时人数自动归零。
- `src/services/messages.ts` 暴露 `MessagesService`，提供 `list` 和 `create`。默认有3条示例祝福；新祝福按时间倒序展示。
- 数据按 `site.invitationId` 隔离保存在 LocalStorage。禁用存储时降级为当前页面内存，并向宾客说明不能持久保存。
- RSVP 留言是私密备注，不会自动公开为祝福。祝福单独提交；React 将内容按文字显示，不解析 HTML。
- **分享链接不会携带手机号、RSVP 数据或私人备注**，只包含 `guest` 称呼。

接入 Supabase / Firebase / 自建 API / Serverless 时，在服务文件里替换接口实现，保留现有返回契约，组件无需绑定特定厂商。`persisted` 表示本次提交是否得到持久保存。接入在线服务时还应同步更新组件中的 Mock 提示、成功说明，并完善服务器校验、限流与隐私说明。

第一版没有用户登录、后台、数据库部署、微信登录/支付或 CMS。

## 9. 生成宾客专属邀请链接

页面直接支持：

```text
https://你的域名/?guest=张先生
https://你的域名/?guest=张先生及家人
```

浏览器会自动处理中文编码。宾客打开后，封面显示「诚邀 张先生 参加我们的婚礼」，回执和留言姓名也会预填；没有 `guest` 时显示默认欢迎语。

页面底部的 **「分享这份幸福」** 可输入称呼、生成并复制专属链接；支持系统原生分享的浏览器还可直接分享。微信内可使用右上角「…」发送给朋友。URL 参数以文字渲染，最长40字；这属于专属称呼，不是身份认证或访问控制。

部署后填写 `site.url`（如 `https://your-wedding.example.com`），重新构建，让 Open Graph 图片使用绝对地址。

**微信分享边界：**普通链接可以直接转发；自定义微信分享标题、缩略图和描述，不保证只靠 Open Graph 生效。稳定的微信分享卡片需要后续配置公众号 JS-SDK、JS 安全域名和服务端签名接口。第一版未集成这些服务。

## 10. 部署

本项目已于 2026-10-26 部署到 Alibaba Cloud Linux 3 ECS，仅服务器本机预览，等待备案后接入 `lihaonany.cn` 与 HTTPS。部署步骤和运行状态见 [ECS 部署说明](deploy/README.md)，验收记录见 [部署记录](docs/DEPLOYMENT.md)。

三个平台都可以直接托管纯静态 `dist/`。当前已有公开 Netlify 临时预览站，ECS 仅服务器本机访问；实际地址、权限状态与验证时间见 [部署记录](docs/DEPLOYMENT.md)。

通用设置：

| 设置       | 值                                                                            |
| ---------- | ----------------------------------------------------------------------------- |
| 项目根目录 | 包含本项目 `package.json` 的目录；若整个工作区入库，设为 `wedding-invitation` |
| 框架       | Vite / React                                                                  |
| 安装命令   | `npm ci`                                                                      |
| 构建命令   | `npm run build`                                                               |
| 输出目录   | `dist`                                                                        |
| Node.js    | 24，或符合 `package.json` engines 的版本                                      |
| 环境变量   | 第一版不需要                                                                  |

### Vercel

1. 把源码推送到你自己的 Git 仓库。
2. 在 Vercel 选择 Add New → Project，导入仓库。
3. 核对根目录、Vite、构建命令与输出目录，点击 Deploy。
4. 需要时绑定域名；将域名填入 `site.url`，再次构建部署。

### Netlify

1. 在 Netlify 导入 Git 仓库。
2. 核对 Base directory、Build command 为 `npm run build`、Publish directory 为 `dist`。
3. 部署。也可以在本地构建后，将 `dist` 文件夹拖入 Netlify 的手动部署入口。

### Cloudflare Pages

1. 在 Cloudflare 的 Workers & Pages 中新建 **Pages** 项目，连接 Git 仓库。
2. 选择 Vite/React 预设或手动填写 `npm run build`、输出 `dist`。
3. 根目录设为项目目录，Node.js 版本选择24，然后部署。
4. 也可以使用 Pages Direct Upload 上传本地构建的 `dist`，无需增加 Worker 或数据库。

以上使用域名根路径部署。站内导航使用 `#story` 等锚点，无需后端路由；查询参数 `?guest=...` 不影响静态文件解析。部署到子路径时，需同时调整 Vite `base` 和配置中的图片/音乐绝对路径。

平台入口可能调整，可参考 [Vite 官方静态部署指南](https://vite.dev/guide/static-deploy.html)。上线后，请用目标微信环境检查域名访问、音乐、地图、分享及加载速度；不同地区的跨境访问表现需要实测。

## 11. 移动端、性能与验收

- 375 / 390 / 430px 宽度有自动化浏览器验收脚本，检查横向溢出、图片比例、破图、相册滑动和回执/留言/分享行为。
- 照片尺寸预留、独立缩略图、原生懒加载；首屏主图设置高优先级；无第三方字体下载。
- 动效只用 CSS + IntersectionObserver，支持 `prefers-reduced-motion`；不支持观察器时直接显示全部内容。
- 音乐遵循手势播放限制，地图采用 HTTPS Web 导航，弹窗兼容触屏并锁定底页滚动。
- 安全区适配、移动端16px输入字号、弹窗键盘焦点循环与关闭后焦点恢复。
- 生产语法目标为 ES2020 / Safari14 / Chrome80。构建目标不等于对所有旧版微信内核提供完整 polyfill。

验收记录见 `docs/VERIFICATION.md`。浏览器模拟不能代替真实 iPhone/Android 微信；第一版未声称完成微信真机测试。

可选复跑浏览器检查（开发时额外安装，不属于运行网站所需依赖）：

```bash
npm install --no-save playwright
npx playwright install chromium
# 另一个终端先运行 npm run dev
node scripts/verify-browser.cjs
```

脚本输出到 `docs/qa/`。`PREVIEW_URL` 可切换测试地址，`PLAYWRIGHT_MODULE` 可指定已安装的 Playwright 模块路径。

## 12. 参考项目与 License

已于 **2026-10-26** 查看两个参考项目的实际 LICENSE 文件：

| 参考项目                               | 地址                                                                                                                                                         | License                              | 本项目参考范围                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ | ----------------------------------------------------- |
| heejin-hwang/mobile-wedding-invitation | [GitHub](https://github.com/heejin-hwang/mobile-wedding-invitation) · [LICENSE](https://github.com/heejin-hwang/mobile-wedding-invitation/blob/main/LICENSE) | MIT，Copyright (c) 2024 heejin-hwang | 移动请柬的信息组织、React工程思路、集中配置、相册体验 |
| dewanakl/undangan                      | [GitHub](https://github.com/dewanakl/undangan) · [LICENSE](https://github.com/dewanakl/undangan/blob/4.x/LICENSE)                                            | MIT，Copyright (c) 2023 dewana_kl    | 宾客称呼、回执、祝福、音乐、倒计时及分享的功能思路    |

本项目的页面、样式和交互均从零编写，未复制两者源码、UI、婚纱照、字体或音乐，也没有引入 Kakao/Toss 相关能力。这里注明设计/功能参考，并不表示使用了上游代码。以后若实际复用 MIT 代码，应保留其原始版权与许可声明。

本项目新增代码采用 **MIT**，见 `LICENSE`。当前国内婚纱照片为第三方摄影作品，不包含在本项目的MIT授权中；本次仅作本地临时预览，不随代码授予照片再分发权限。来源见 `docs/ASSETS.md`。张杰《这，就是爱》的音频由用户提供，不包含在本项目代码的MIT授权中。第三方npm包各自遵循随包许可证。

## 13. 下一阶段建议与真实资料

优先替换真实资料并做微信真机验收，再接在线 RSVP/留言服务；根据需要增加祝福审核、防刷、导出回执和微信 JS-SDK 分享卡片。无需为了第一版先建设后台或数据库系统。

需要提供：新人中英文名及介绍、婚礼日期与时间、酒店/宴会厅/地址与入口坐标、流程、恋爱时间线、封面及结尾照片和10～30张相册照片、可使用的背景音乐、回执截止日期/最大同行人数、开场与结尾文案。礼金二维码仅在你决定启用时提供。

## 当前定制状态

- 新郎：李浩楠；新娘：杨艳艳。
- 婚礼：2027-10-04，星期一，上午10:00。
- 酒店：清河居度假酒店（栾川老君山店）。
- 地址与坐标取自本人提供的高德酒店分享信息，导航目的地为 `111.61287948489188,33.775489894725155`。
- 宴会厅、签到时间、婚宴开始时间及回执截止日期尚待确认，未沿用旧示例内容。
- 恋爱时间线：2020年玫瑰庄园实习相识、2020-10-15相恋、研究生郑州与咸阳异地三年、2025年6月毕业后在北京共同工作、2027年10月4日婚礼。
- 照片：12张国内森系摄影网图，未来替换真人婚纱照。
- 音乐：用户提供的张杰《这，就是爱》MP3已接入，首次交互后播放，支持暂停和循环。

首图已替换为工作区中的 `首图.png`，页面使用优化后的 `public/images/hero/cover-user.webp`（约131KB）。`hero.titlePosition` 可选 `top` / `bottom`；当前为 `bottom`，让标题避开照片中的面部。
