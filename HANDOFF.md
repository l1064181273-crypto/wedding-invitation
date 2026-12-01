# Gorkbot 项目交接

交接日期：2026-11-09（北京时间）。本文与当前工作区一起交接；这是已有项目的接手说明。

## 1. 从哪里开始

- 本机项目目录：`/Users/bytedance/Desktop/Batydance/github - yy/wedding-invitation`。
- 先读本文，再读 `README.md`、`src/config/wedding.ts`、`docs/DEPLOYMENT.md`、`deploy/README.md`。
- 可直接发送给接手 AI 的指令：`HANDOFF_PROMPT.md`。
- Git HEAD：`8336fcb3e3b0796a67c5d49cf8b97b3eef4ab82b`。当前有未提交的配置、部署脚本、文档和验收记录；不能仅凭 HEAD 判断完整进度，也不能重置工作区丢弃它们。
- 同一台电脑接手，直接打开上述原目录即可保留 Git 历史、素材和本地工具。交接 ZIP 是含未提交文件的快照，不包含 Git 历史、依赖或登录凭证。

## 2. 用户目标与偏好

中文、手机优先、适合微信打开的私人婚礼请柬 H5。视觉为婚纱画册、雾白、鼠尾草绿、宋体标题、留白与克制动画。保持现有设计，避免模板化 Bootstrap 风格与大面积艳红。

核心内容集中在 `src/config/wedding.ts`，用户主要更换配置与 `public/` 素材。技术栈为 React、TypeScript、Vite、CSS Modules，动画使用 CSS 与 IntersectionObserver。保留轻量静态架构。

用户明确选择个人网站与自己的阿里云服务器、域名，不使用公司飞书资源。不要重新迁移到飞书/妙搭，或因分享问题重复创建托管站点。

用户希望推进已授权的工作，避免重复确认；新增付费资源、密钥、权限或有影响的基础设施变更需按实际范围与用户确认。此前授权包括婚礼页面公开分享，当前 Netlify 站点已获单独明确公开授权。文档中的历史授权不能替代新工具自身的访问检查。

## 3. 已确认婚礼资料

| 项目 | 内容 |
| --- | --- |
| 新郎 | 李浩楠 / HAONAN LI |
| 新娘 | 杨艳艳 / YANYAN YANG |
| 婚期 | 2027-10-04，星期一，上午 10:00，中国标准时间 +08:00 |
| 酒店 | 清河居度假酒店（栾川老君山店） |
| 地址 | 河南省洛阳市栾川县鸾州大道与长春路交叉口向西50米路南 |
| 高德坐标 | 经度 111.61287948489188，纬度 33.775489894725155；POI B0H3L7NDZ3 |
| 恋爱经历 | 2020 年本科大三玫瑰庄园实习相识；2020-10-15 相恋；研究生在郑州、咸阳异地三年；2025 年 6 月毕业后共同到北京工作；2027 年婚礼 |
| 音乐 | 用户提供的张杰《这，就是爱》MP3，已接入，首次交互尝试播放，支持暂停与循环 |

宴会厅、签到时间、婚宴开始时间、回执截止日期尚未确认，继续显示待定，不自行编造。婚期与婚礼资料的内容以配置文件和用户后续更新为准。

## 4. 功能与实现位置

| 内容 | 状态 / 文件 |
| --- | --- |
| 全局配置 | `src/config/wedding.ts`；姓名、时间、文案、照片、故事、流程、地图、音乐与开关 |
| 页面骨架与信息章节 | `src/App.tsx`、`src/sections/InvitationSections.tsx` |
| 画册相册 | `src/sections/Gallery.tsx`；12 张示例图、缩略图懒加载、展开全部、大图、触摸滑动、相邻大图预载 |
| 背景音乐 | `src/components/Music.tsx`；手势播放、暂停、循环，初始 preload=none |
| 宾客称呼 / 分享 | `src/utils/guest.ts`、`src/components/Share.tsx`；`?guest=张先生`，分享链接使用当前页面地址 |
| 倒计时 / 星期 | `src/utils/date.ts`；婚礼进行中与礼成状态 |
| 地图 | `src/utils/map.ts`；高德 / 腾讯 / 自定义链接，无地图 SDK 或 API Key |
| RSVP | `src/sections/Rsvp.tsx` + `src/services/rsvp.ts`；UI 完成，只有 LocalStorage Mock |
| 祝福 | `src/sections/Messages.tsx` + `src/services/messages.ts`；UI 完成，3 条示例祝福与本机新增数据 |
| 存储 | `src/services/storage.ts`；按 invitationId 隔离，禁用存储时降级内存 |
| 礼金 | 配置默认 `gift.enabled=false`；仅可选二维码展示，无支付接口 |
| 分享元信息 | `vite.config.ts` 从配置生成 title、description、OG；尚无微信 JS-SDK 与签名后端 |

**RSVP 与祝福没有在线后台，不会把宾客填写内容发给新人，也不会跨设备同步。** 保留准确的 Mock 提示。后端接入时在 services 层替换实现，并同步调整成功提示、服务端校验与访问控制。

初版没有登录、后台、数据库部署、微信登录/支付、小程序或复杂 CMS，后续按用户实际需求逐步增加。

## 5. 照片、音乐与许可

- 封面使用用户指定的首图：`public/images/hero/cover-user.webp`，1086×1448，约 131 KiB。标题在底部，主体位置 center 20%，已检查手机裁切；不要恢复成旧示例首图。
- 原始首图在工作区上一级 `首图.png`；交接 ZIP 另外附有 `original-assets/首图.png`。
- 相册 12 张为国内摄影网站的第三方样片，未来换成真人婚纱照。结尾与故事图片仍需一起复核替换。来源见 `docs/ASSETS.md`、`docs/domestic-photo-sources.json`。
- 音乐：`public/music/zhe-jiu-shi-ai.mp3`，约 4.5 MB，保留用户原始音频字节。说明见 `public/music/README.md`。无需重新寻找音源。
- 第三方照片与音乐不在项目 MIT 代码授权内；正式使用前由用户提供自有素材或确认授权。
- 参考 `heejin-hwang/mobile-wedding-invitation` 与 `dewanakl/undangan` 的信息/功能思路，两者 MIT，原始核对记录与链接在 README。页面从零编写，未复制参考项目代码或 UI。

## 6. 部署现状

### 临时预览：Netlify

- URL：`https://comforting-liger-4a3627.netlify.app/`。
- 项目 ID：`f8a42bd4-39be-403d-9adc-7b0ffccfffba`。
- 最近已记录部署 ID：`6adf4f9db64d46ed903e192a`。
- 用户手动上传 dist，尚未建立自动 Git 发布流程。改本地文件不会自动更新线上。
- 初始 Private 导致匿名请求 401、跳 Netlify 登录；用户明确授权后已改 Public。
- 2026-11-09 本会话复查，无 Cookie 的首页请求为 HTTP 200。国内所有手机网络和微信尚未完成全面真机验收，不能承诺均可访问。
- 浏览器登录属于用户现有个人 Netlify 账号。另一 AI 不会因拿到文档而自动继承浏览器控制权；需使用它自己的正规登录/授权方式。

### 正式目标：阿里云 ECS + lihaonany.cn

| 项目 | 内容 |
| --- | --- |
| 实例 | i-2ze7j6czd1qnfqbo6yj9，地域 cn-beijing |
| 公网 IP | 101.201.104.184 |
| 系统 / 配置 | Alibaba Cloud Linux 3.2104 LTS，2 vCPU / 2 GiB |
| 静态目录 | /var/www/wedding |
| Nginx 配置 | /etc/nginx/wedding-invitation.conf |
| systemd 服务 | wedding-invitation.service |
| 当前监听 | **127.0.0.1:8008，仅服务器本机** |
| 正式域名 | https://lihaonany.cn；2026-11-09 本会话检查无法解析 |
| 备案 | 上次用户提供状态为进行中，最新是否通过尚未确认，不能当作已完成 |

2026-11-09 本会话只读复查：服务 active、开机启动 enabled、8008 仅回环监听、本机首页 HTTP 200。2026-10-26 的全部 34 个文件哈希、MIME、音乐 Range 206 等验收见 `docs/qa/ecs-deployment.json`。

**服务器上已有 Harbor、Nginx Proxy Manager、Portainer 等 Docker 服务，80/443 已由 nginx-app 占用。不要覆盖已有代理配置、停止已有容器或抢占端口。** 当前站点使用独立 Nginx 进程和独立 systemd 服务。正式接入时需要核对 Docker 网络，容器内 127.0.0.1 不等于宿主机回环地址。

安装、验证脚本在 `deploy/`。已上传部署包 `/tmp/wedding-4333473d9eac.zip`，对应 SHA256 见 `deploy/README.md`。/tmp 文件可能被系统清理，使用前核对；更新源码后应重新构建与打包，不能把旧部署包当作最新版本。

### 本机 Workbench CLI 与认证

- 同机已有 `.tools/workbench` v1.0.4，来源为阿里云官方安装脚本，安装时通过官方 SHA256 校验；`.tools/` 被 Git 忽略，交接 ZIP 不包含二进制。
- 用户已自行配置 RAM 凭证并完成授权，11-09 只读核对仍可登录。凭证保存在用户自己的 `~/.workbench/config.json`，不属于源码，**交接文档与 ZIP 不复制或展示密钥**。
- 同机同一系统用户可复用已有 CLI；跨电脑需要安装官方 CLI，由用户在新机器自行配置凭证。策略记录在 `deploy/workbench-ram-policy.json`；不要为方便接手自动扩大权限或创建新的 AccessKey。
- 只读核对例子（在项目目录执行）：

```bash
./.tools/workbench exec -i i-2ze7j6czd1qnfqbo6yj9 -r cn-beijing -c 'systemctl is-active wedding-invitation; curl -I http://127.0.0.1:8008/'
```

- 原 Sites 地址因用户手机遇到 Cloudflare 拦截，已不作为主要分享方案；历史 ID 在 `docs/DEPLOYMENT.md`，不必创建新的 Sites 或飞书应用。

## 7. 接手验收基线

在项目目录执行：

```bash
npm ci          # 新电脑 / 缺少依赖时执行
npm run dev
# 另一终端：
npm test
npm run build
npm run lint
```

2026-11-09 本次交接已复跑：

- `npm test`：6 / 6 通过。
- `npm run build`：TypeScript + Vite 生产打包成功。构建不会自动发布到 Netlify 或 ECS。
- `npm run lint`：退出码 0，有 2 条非阻断 warning：`src/utils/guest.ts:3` 的控制字符过滤正则；`src/sections/InvitationSections.tsx:116` 的 render 内 Date.now。未在交接任务中改动产品逻辑，接手后按需要修正或说明。
- 既有 Chromium 检查覆盖 375 / 390 / 430px、首图比例、横向溢出、相册与 Mock 表单。最新音乐与封面报告优先于早期综合报告中的旧状态。
- 尚未完成真实 iPhone / Android 微信的系统验收；不要把浏览器模拟或 HTTP 200 写成全部微信环境已通过。

## 8. 建议后续顺序

1. 先读取工作区，报告理解的现状与未提交文件；确认用户当前优先事项，不重建项目。
2. 确认备案最新结果。通过后接域名 DNS、现有代理路由、HTTPS、备案号，再做外网与微信验收；按云服务商备案要求开通公网服务。
3. 按用户提供的素材替换相册、结尾图及剩余示例图，补齐宴会厅、签到与开席时间。
4. 准备正式收集回执时，选定在线服务，在现有 services 接口层接入；提供可给新人查看/导出的数据渠道。
5. 临时 Netlify 站的 `og:image` 仍由 `site.url=https://lihaonany.cn` 生成，正式域名未接通前缩略图地址不可用；不要把它当作已经完成微信分享卡片。根据最终托管地址调整后重新构建发布；宾客专属分享 URL 本身使用当前页面地址。
6. 根据需要处理 lint warning、加入祝福审核/防刷，再考虑公众号 JS-SDK 分享卡片。避免无需求增加复杂后台。

交接完成后，以用户在 Gorkbot 的最新指令为准。本文件记录既有事实与待办，不能替代实时权限、备案结果或线上状态检查。
