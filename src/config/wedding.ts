export interface Photo {
  src: string
  thumbnail?: string
  alt: string
  width: number
  height: number
  position?: string
}
export interface WeddingConfig {
  site: { title: string; description: string; invitationId: string; url: string }
  couple: { groom: Person; bride: Person }
  wedding: {
    date: string
    time: string
    venue: string
    hall: string
    address: string
    city: string
    timezoneOffset: string
    durationHours: number
  }
  hero: {
    image: string
    position: string
    eyebrow: string
    greeting: string
    verticalText: string
    titlePosition?: 'top' | 'bottom'
  }
  opening: { title: string; lines: string[]; note: string }
  countdown: { title: string; startedText: string; endedText: string }
  story: { date: string; title: string; description: string }[]
  gallery: Photo[]
  map: {
    provider: 'amap' | 'tencent' | 'custom'
    longitude: number
    latitude: number
    customUrl: string
    transportNote: string
  }
  schedule: {
    time: string
    title: string
    description: string
    icon: 'glass' | 'rings' | 'dinner'
  }[]
  music: {
    enabled: boolean
    src: string
    title: string
    volume: number
    playOnFirstInteraction: boolean
    sourceUrl?: string
  }
  rsvp: { enabled: boolean; maxGuests: number; deadline: string; note: string }
  messages: {
    enabled: boolean
    initial: { id: string; name: string; content: string; createdAt: string }[]
  }
  gift: { enabled: boolean; title: string; note: string; wechatQr: string; alipayQr: string }
  ending: { image: string; position: string; text: string; subtitle: string }
  share: { title: string; text: string }
}
interface Person {
  name: string
  englishName: string
  introduction: string
  photo?: string
}

// 定制请柬从这里开始。所有日期均按婚礼所在地时区解释；图片路径相对于 public/。
export const weddingConfig: WeddingConfig = {
  site: {
    title: '浩楠与艳艳 · 婚礼邀请',
    description: '山水一程，三生有幸。诚邀你与我们一起，见证爱的下一章。',
    invitationId: 'haonan-yanyan-20271004', // 更换婚礼时修改，用于隔离本机 Mock 数据。
    url: 'https://haonan-yanyan-wedding-2027.quiet-pony-7652.chatgpt.site', // 当前预览域名，用于分享预览图片。
  },
  couple: {
    groom: {
      name: '李浩楠',
      englishName: 'HAONAN LI',
      introduction: '从玫瑰庄园的初见，\n到此后每一天的并肩。',
    },
    bride: {
      name: '杨艳艳',
      englishName: 'YANYAN YANG',
      introduction: '走过郑州与咸阳的距离，\n也走向北京和我们的未来。',
    },
  },
  wedding: {
    date: '2027-10-04',
    time: '10:00',
    timezoneOffset: '+08:00',
    durationHours: 5,
    venue: '清河居度假酒店',
    hall: '宴会厅名称待确认',
    address: '河南省洛阳市栾川县鸾州大道与长春路交叉口向西50米路南',
    city: '洛阳 · 栾川',
  },
  hero: {
    image: '/images/hero/cover-user.webp',
    position: 'center 20%',
    titlePosition: 'bottom',
    eyebrow: 'FROM OUR FIRST HELLO TO FOREVER',
    verticalText: '从玫瑰庄园的初见 · 到余生的每一天',
    greeting: '诚邀你，见证我们人生中最温柔的时刻',
  },
  opening: {
    title: '走过的距离，\n都通向彼此。',
    lines: [
      '故事始于2020年，玫瑰庄园的一次相遇。',
      '后来，郑州与咸阳相隔的三年，',
      '被一次次奔赴，写成了相爱的日常。',
      '如今在北京并肩生活，也将携手走向余生。',
    ],
    note: '2027年10月4日，邀你在栾川，见证我们的下一程。',
  },
  countdown: {
    title: '好日子，慢慢靠近',
    startedText: '婚礼进行中 · 谢谢你来到我们的幸福现场',
    endedText: '礼成，爱继续 · 谢谢你的见证与祝福',
  },
  story: [
    {
      date: '2020',
      title: '玫瑰庄园，初次相见',
      description:
        '本科大三的实习，让我们在玫瑰庄园相识。\n那时还不知道，一次平凡的相遇，会成为往后故事的开篇。',
    },
    {
      date: '2020.10.15',
      title: '从这一天，成为我们',
      description: '把藏在日常里的喜欢，认真说给彼此听。\n从此，分享生活的人，也是心里最特别的人。',
    },
    {
      date: '研究生三年',
      title: '郑州与咸阳，心在一起',
      description:
        '读研的三年，我们在郑州与咸阳两地生活。\n距离让见面变得珍贵，也让每一次奔赴都有了意义。',
    },
    {
      date: '2025.06',
      title: '北京，这次终于并肩',
      description:
        '毕业后，我们一起到北京工作。\n把隔着屏幕的晚安，慢慢过成同一座城市里的朝夕与四季。',
    },
    {
      date: '2027.10.04',
      title: '下一程，是一生',
      description:
        '从玫瑰庄园出发，走过异地，走进彼此的日常。\n这一天，我们想牵着对方的手，也邀请你见证故事新的开始。',
    },
  ],
  gallery: [
    {
      src: '/images/gallery/01.webp',
      thumbnail: '/images/gallery/01-thumb.webp',
      alt: '树影下，故事的开篇',
      width: 1440,
      height: 960,
    },
    {
      src: '/images/gallery/02.webp',
      thumbnail: '/images/gallery/02-thumb.webp',
      alt: '草地上并肩的我们',
      width: 1067,
      height: 1600,
    },
    {
      src: '/images/gallery/03.webp',
      thumbnail: '/images/gallery/03-thumb.webp',
      alt: '把温柔留在这一刻',
      width: 1097,
      height: 1600,
    },
    {
      src: '/images/gallery/04.webp',
      thumbnail: '/images/gallery/04-thumb.webp',
      alt: '阳光里的笑意',
      width: 1440,
      height: 959,
    },
    {
      src: '/images/gallery/05.webp',
      thumbnail: '/images/gallery/05-thumb.webp',
      alt: '回头，身边还是你',
      width: 1066,
      height: 1600,
    },
    {
      src: '/images/gallery/06.webp',
      thumbnail: '/images/gallery/06-thumb.webp',
      alt: '一起望向往后的日子',
      width: 1067,
      height: 1600,
    },
    {
      src: '/images/gallery/07.webp',
      thumbnail: '/images/gallery/07-thumb.webp',
      alt: '牵手，走向下一程',
      width: 1067,
      height: 1600,
    },
    {
      src: '/images/gallery/08.webp',
      thumbnail: '/images/gallery/08-thumb.webp',
      alt: '林间留白与相伴',
      width: 1440,
      height: 960,
    },
    {
      src: '/images/gallery/09.webp',
      thumbnail: '/images/gallery/09-thumb.webp',
      alt: '风经过，也有你经过',
      width: 1067,
      height: 1600,
    },
    {
      src: '/images/gallery/10.webp',
      thumbnail: '/images/gallery/10-thumb.webp',
      alt: '珍藏一个温柔的瞬间',
      width: 1067,
      height: 1600,
    },
    {
      src: '/images/gallery/11.webp',
      thumbnail: '/images/gallery/11-thumb.webp',
      alt: '近一点，再近一点',
      width: 1440,
      height: 960,
    },
    {
      src: '/images/gallery/12.webp',
      thumbnail: '/images/gallery/12-thumb.webp',
      alt: '把日常过成心动',
      width: 1440,
      height: 960,
    },
  ],
  map: {
    provider: 'amap',
    longitude: 111.61287948489188,
    latitude: 33.775489894725155,
    customUrl: '',
    transportNote: '导航定位已按酒店高德位置设置。\n停车及宴会厅信息确认后补充。',
  },
  schedule: [
    {
      time: '时间待定',
      title: '赴约 · 宾客签到',
      description: '欢迎你，来到我们的幸福现场',
      icon: 'glass',
    },
    {
      time: '10:00',
      title: '见证 · 婚礼仪式',
      description: '把「我愿意」，说给彼此，也说给你听',
      icon: 'rings',
    },
    {
      time: '时间待定',
      title: '欢聚 · 婚宴开始',
      description: '举杯、谈笑，让幸福慢一点散场',
      icon: 'dinner',
    },
  ],
  music: {
    enabled: true,
    src: '/music/zhe-jiu-shi-ai.mp3', // 用户提供的原始MP3，本地托管，首次交互后播放。
    title: '这，就是爱 · 张杰',
    volume: 0.3,
    playOnFirstInteraction: true,
    sourceUrl: 'https://y.qq.com/n/ryqq/songDetail/002WMf1v4FFbm9',
  },
  rsvp: {
    enabled: true,
    maxGuests: 10,
    deadline: '',
    note: '为方便安排席位，请提前告诉我们是否出席。期待与你相见。',
  },
  messages: {
    enabled: true,
    initial: [
      {
        id: 'demo-1',
        name: '小满',
        content: '走过异地，也走向彼此。愿你们眼里有光，日子里有爱。',
        createdAt: '2026-10-20T10:30:00+08:00',
      },
      {
        id: 'demo-2',
        name: '陈一然',
        content: '最好的爱情，是和你一起把日子过成诗。新婚快乐，我们婚礼见！',
        createdAt: '2026-10-21T14:20:00+08:00',
      },
      {
        id: 'demo-3',
        name: '阿宁',
        content: '愿你们有数不尽的明天，也有永远如初的心动。',
        createdAt: '2026-10-23T09:10:00+08:00',
      },
    ],
  },
  gift: {
    enabled: false,
    title: '心意，已收到',
    note: '你的到来，就是我们最好的礼物。',
    wechatQr: '',
    alipayQr: '',
  },
  ending: {
    image: '/images/hero/ending.webp',
    position: 'center',
    text: '山水一程，三生有幸',
    subtitle: '期待与你相见',
  },
  share: {
    title: '李浩楠 & 杨艳艳，邀你赴一场婚礼',
    text: '2027.10.04 上午10:00 · 洛阳栾川清河居度假酒店。期待与你相见。',
  },
}
