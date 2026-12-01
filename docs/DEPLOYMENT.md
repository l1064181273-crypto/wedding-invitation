# 部署记录

## 当前临时预览：Netlify

地址：https://comforting-liger-4a3627.netlify.app/

2026-10-26，用户上传静态文件后，站点初始为 Private，匿名请求返回 401 并跳转到 Netlify 登录。用户明确同意此 Netlify 站点公开后，已在控制台执行 Make public。

- 匿名、无 Cookie 的首页请求现为 200。
- JS / CSS / 首图及带中文宾客参数的页面均为 200；音乐 Range 为 206 / 1024 字节。
- 浏览器实际显示婚礼页面，无登录提示。
- 未验证所有国内手机网络及微信的可达性，仍需宾客端实测。
- 本地 Mock 回执与留言不会同步给其他人或新人。
- 验证记录：`docs/qa/netlify-access.json`。

## 当前目标：阿里云 ECS

用户在手机网络访问原 Sites 地址时遇到 Cloudflare 拦截，因此原地址不能作为已通过微信验收的预览链接。现改为个人域名 `lihaonany.cn` + 阿里云 ECS，备案进行中。

2026-10-26 20:50（北京时间）完成 ECS 本机部署与验收。官方 Workbench CLI v1.0.4 在用户完成 RAM 授权后成功查询实例、上传部署包并执行安装。

- 网站根目录：`/var/www/wedding`。
- 独立配置：`/etc/nginx/wedding-invitation.conf`。
- systemd 服务：`wedding-invitation`，active / enabled。
- 监听：仅 `127.0.0.1:8008`，公网入口尚未配置。
- Nginx 配置检查通过；34 个文件哈希、HTTP 响应类型及长度均通过；音乐 Range 206；中文宾客链接首页 200；缺失图片 404。
- 现有 Docker 容器保持运行，未修改其 80 / 443 入口。
- DNS、HTTPS 尚未配置，等待备案完成后接入。
- RSVP / 留言仍为浏览器本地 Mock。

部署材料与实际环境见 `deploy/README.md`，完整验收证据见 `docs/qa/ecs-deployment.json`。

## 原 Sites 发布记录

2026-10-26，Sites 首次发布成功。

- 地址：https://haonan-yanyan-wedding-2027.quiet-pony-7652.chatgpt.site
- 项目ID：`appgprj_6adef9e45b2c819188b3824da8a6231f`
- 部署ID：`appgdep_6adefa6d1330819180a01daa63e0c4bc`
- 源码提交：`8336fcb3e3b0796a67c5d49cf8b97b3eef4ab82b`
- 构建目录：`dist`
- 已按用户明确授权设置为公开访问（public），知道链接即可访问，无需登录；2026-10-26更新。

该版本包含用户首图与张杰《这，就是爱》MP3。RSVP和祝福仍为当前浏览器的Mock，不会同步给新人或其他宾客。

如需维护旧 Sites 版本，应复用 `.openai/hosting.json` 中的项目 ID。当前正式部署目标为上述阿里云 ECS。
