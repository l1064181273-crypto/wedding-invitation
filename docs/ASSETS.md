# 当前临时照片与音乐

## 照片

按用户“先用国内网图，之后替换真人婚纱照”的要求，本次将海外示例照片替换为一组国内森系、自然、胶片风婚纱摄影作品。

- 来源：[进部摄影 · 草地树影公开客片](https://jinbuphoto.com/works/matdir-cand-32ffe30b369c51/)。
- 共12张，原始图片URL记录在 `docs/domestic-photo-sources.json`。
- `public/images/gallery/01.webp` 至 `12.webp` 对应原作品同编号图片；`*-thumb.webp` 为其压缩缩略图。
- 当前首图 `public/images/hero/cover-user.webp` 来自用户放入工作区的 `首图.png`，仅转换为WebP优化体积，保留1086×1448像素，原文件未改动。
- `public/images/hero/cover.webp` 为之前的01号示例封面，已停用；`ending.webp` 来自08号图片。
- 这些人物不是李浩楠与杨艳艳，仅用于当前本地初版预览。

第三方摄影作品版权归原作者；未发现授予本项目的开放再分发许可，照片不包含在代码的MIT授权内。本次没有发布公网，正式请柬应替换为新人本人照片。

## 音乐

音频由用户放入工作区，原文件名 `M5000049TMl916vx1p.mp3`，已原样复制到 `public/music/zhe-jiu-shi-ai.mp3`。

- ID3标签：曲名《这就是爱》，歌手张杰，专辑《听！我们的歌》。
- 文件格式：MP3，128kbps，44.1kHz，立体声，约4.5MB。
- 原文件与项目文件SHA-256一致：`39bd20203c01926d9d661dc61a22cf438fddf4ebbf837c0716409df85b8d7e09`。
- 配置：启用，音量0.3，用户首次交互后播放，循环开启。
- 音频未经过转码或裁剪，不依赖外部音乐平台的临时直链；音频不包含在项目代码的MIT许可中。

更换方式见 `public/music/README.md`。

图标、树叶线稿与favicon由本项目SVG绘制，无外部图标或字体依赖。
