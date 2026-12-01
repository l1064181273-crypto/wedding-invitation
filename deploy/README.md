# 阿里云 ECS 部署

当前为静态网站：本机构建，ECS 提供静态文件；服务器无需 Node、数据库或额外购买 OSS。RSVP 和祝福仍是当前浏览器的 Mock，迁移不会自动实现多人数据同步。

## 已确认环境（2026-10-26）

- 域名：`lihaonany.cn`，配置文件 `site.url` 已更新；尚未修改 DNS。
- ECS：北京地域，Alibaba Cloud Linux 3.2104 LTS，2 vCPU / 2 GiB。
- 备案：进行中。
- 服务器已有 Docker、Harbor、Nginx Proxy Manager、Portainer。公网 80 / 443 已由现有容器使用。
- 本机官方 Workbench CLI v1.0.4 已安装于 `.tools/workbench`，下载时通过官方 SHA256 校验；已配置凭证，用户授权后查询和免密远程执行均已通过。
- 安装脚本已在目标服务器执行，服务已运行且设为开机启动；当前仅服务器本机可访问，没有新公网预览链接。

## 本机配置 Workbench CLI

在项目目录执行：

```bash
./.tools/workbench config
```

按提示配置具备所需权限的 RAM 用户凭证。当前凭证和 RAM 授权已完成，查询实例及远程执行已通过。

`workbench-ram-policy.json` 为当前已知实例准备了自定义策略：查询操作作用于账号资源，登录与终端仅作用于目标 ECS，另允许结束 Workbench 会话。不包含 AI 聊天、ECS 修改、全量管理员权限或创建服务关联角色权限；若后续发现额外缺失权限，再根据实际错误核对。请由账号管理员在 RAM 控制台创建策略并授予当前配置凭证的 RAM 用户。

密钥只在本机输入，不粘贴到聊天、源码或部署包。CLI 保存于 `~/.workbench/config.json`，不依赖浏览器登录状态。不要使用主账号 AccessKey。

如果本机 Alibaba Cloud CLI 已有可用凭证，也可使用 `./.tools/workbench config --mode AliyunCLI`。当前机器尚无该配置。

参考：[阿里云安装与凭证配置文档（含最小权限策略）](https://help.aliyun.com/zh/ecs/user-guide/install-and-configure-workbench-cli-credentials)。

## 备案期间的本机预览

部署包结构为 `site/`（dist 内文件）和 `deploy/`。传输使用官方 CLI 的 upload 命令；解压到服务器新建的临时目录后，先核对包的 SHA256，再执行：

```bash
bash deploy/install-local-preview.sh
```

脚本仅适用于 Alibaba Cloud Linux 3，以 root 运行。它在缺少主机 Nginx 时使用 dnf 安装，并创建独立配置 `/etc/nginx/wedding-invitation.conf` 与独立服务 `wedding-invitation.service`。网站目录为 `/var/www/wedding/`，仅监听 `127.0.0.1:8008`。已有非本项目目录或端口冲突时会停止。

它不会替换现有 Nginx Proxy Manager 的 80 / 443 端口配置，也不会修改现有容器。`nginx.conf.example` 是另一种独立站点的参考配置，当前部署使用 `nginx-standalone.conf`。

安装后验证服务状态、Nginx 配置、首页 200、音乐 Range 206，并核对图片资源。

## 已完成验收

- 服务：`wedding-invitation` active / enabled。
- 地址：仅服务器本机 `http://127.0.0.1:8008`；公网入口未配置。
- Nginx 配置检查通过。
- 34 个静态文件与部署包逐一 SHA256 比对一致，HTTP HEAD 返回 200，长度与 MIME 类型正确。
- 带中文 guest 参数的首页返回 200；音乐 Range 返回 206 / 1024 字节；缺失图片返回 404。
- 原有容器仍在运行，未调整其端口、配置或数据。
- 验收脚本：`verify-preview.py`；记录：`docs/qa/ecs-deployment.json`。
- 已上传部署包：`/tmp/wedding-4333473d9eac.zip`，SHA256：`4333473d9eac4e5a1a0636bb20795898c29a52b821d9833c309ad38c6fdb4ab3`。

可在服务器终端执行 `curl -I http://127.0.0.1:8008/` 检查；手机不能直接访问该回环地址。

## 正式上线

备案通过后，再将域名解析至 ECS 公网 IP，并在现有入口代理中新增本域名路由、配置 HTTPS 和备案号。代理运行在容器中，不能直接把容器内的 `127.0.0.1` 当作宿主机地址；正式接入前需核对现有 Docker 网络。

最终使用实际微信与手机网络验收图片、音乐、相册、导航和宾客专属链接。

备案期间不通过公网 IP 绕过备案要求，参考：[阿里云 ECS 网站访问说明](https://www.alibabacloud.com/help/zh/ecs/support/what-do-i-do-if-i-cannot-access-a-website-hosted-on-an-instance)。
