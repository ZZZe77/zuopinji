export const profile = {
  name: '王志谦',
  availability: '可立即到岗 · 每周出勤 5 天 · 可实习 6 个月及以上',
  avatar: '/assets/avatar/zhiqian.webp',
  avatarSmall: '/assets/avatar/zhiqian-420.webp',
  resume: '/assets/resume/wang-zhiqian.pdf',
  contacts: [
    { key: 'email', label: '邮箱', value: '17839616302@163.com', protocol: 'mailto:' },
    { key: 'phone', label: '电话', value: '17839616302', protocol: 'tel:' },
  ],
}

export const navigation = [
  { label: '首页', id: 'home' },
  { label: '关于我', id: 'about' },
  { label: '精选项目', id: 'projects' },
  { label: '个人优势', id: 'skills' },
]

export const experiences = [
  {
    title: 'AI 产品经理',
    date: '2026.09 — 2026.12',
    context: '广州狮拓人工智能科技有限公司',
    description: '参与从零搭建企业招聘智能体，负责 HR 端页面与交互实现。我建议精简测评环节，让不同角色能对候选人的回答点赞、收藏和评论。两项建议均被团队采纳并落地。',
  },
  {
    title: '跨境电商运营',
    date: '2026.07 — 2026.09',
    context: 'TikTok 日本跨境电商创业项目',
    description: '参与日本市场 TikTok 直播运营及短视频策划、拍摄与剪辑，主账号粉丝达到 1.8 万+。提出阶梯式满额赠促销方案，消化积压商品，日 GMV 从 15–20 万日元提升至稳定 23 万日元以上，单日峰值约 38 万日元。',
  },
  {
    title: '个人自媒体与直播运营',
    date: '2026.05 — 2026.07',
    context: '考研咨询运营与商业化实践 · 个人项目',
    description: '在抖音、小红书发布备考及择校图文，累计浏览量达到 12 万+。通过直播答疑、连麦互动获取客户，单场新增粉丝 50–70 人，账号粉丝达到 1,000+。搭建从内容引流到付费咨询的转化链路，累计服务 60+ 名付费用户。',
  },
]

export type ProjectWork = {
  type: 'image' | 'video'
  imageGroup?: 'account'
  title: string
  src: string
  preview: string
  thumbnail?: string
  previewWidth?: number
  aspectRatio?: number
  videoFit?: 'cover' | 'contain'
}

export type Project = {
  id: string
  name: string
  context: string
  date: string
  cardDescription: string
  description: string
  metrics: readonly (readonly [string, string])[]
  sections: readonly (readonly [string, string])[]
  works: readonly ProjectWork[]
  imageTitle?: string
  videoTitle?: string
}

export const projects: readonly Project[] = [
  {
    id: 'ecommerce',
    name: 'TikTok 跨境电商运营',
    context: '日本市场 · 电商运营',
    date: '2026.07 — 2026.09',
    cardDescription: '产品海报与宣传视频',
    description: '为日本市场的捏捏乐盲盒设计阶梯满赠活动，活动后日 GMV 从 15–20 万日元提升至稳定 23 万日元以上。',
    metrics: [['1.8 万+', '主账号粉丝'], ['23 万+', '活动后日 GMV（日元）'], ['约 38 万', '单日峰值（日元）']],
    imageTitle: '产品海报',
    works: [
      { type: 'image', imageGroup: 'account', title: 'Merilux999 TikTok 账号截图', src: '/assets/ecommerce/images/account-screenshot.png', preview: '/assets/ecommerce/covers/account-screenshot.webp', thumbnail: '/assets/ecommerce/covers/account-screenshot-400.webp', previewWidth: 1479, aspectRatio: 1479 / 342 },
      { type: 'image', title: '萌宠捏捏乐海报', src: '/assets/ecommerce/images/pet-toast.png', preview: '/assets/ecommerce/covers/pet-toast.webp', thumbnail: '/assets/ecommerce/covers/pet-toast-400.webp', previewWidth: 850 },
      { type: 'image', title: '星愿甜心捏捏乐海报', src: '/assets/ecommerce/images/star-sweetheart.png', preview: '/assets/ecommerce/covers/star-sweetheart.webp', thumbnail: '/assets/ecommerce/covers/star-sweetheart-400.webp', previewWidth: 850 },
      { type: 'image', title: '爆米花萌趣捏捏乐海报', src: '/assets/ecommerce/images/popcorn.png', preview: '/assets/ecommerce/covers/popcorn.webp', thumbnail: '/assets/ecommerce/covers/popcorn-400.webp', previewWidth: 850 },
      { type: 'image', title: '青柠捏捏乐海报', src: '/assets/ecommerce/images/lime.png', preview: '/assets/ecommerce/covers/lime.webp', thumbnail: '/assets/ecommerce/covers/lime-400.webp', previewWidth: 850 },
      { type: 'image', title: '冰蓝蓝莓捏捏乐海报', src: '/assets/ecommerce/images/blueberry.png', preview: '/assets/ecommerce/covers/blueberry.webp', thumbnail: '/assets/ecommerce/covers/blueberry-400.webp', previewWidth: 850 },
      { type: 'image', title: '马卡龙配色甜心礼盒海报', src: '/assets/ecommerce/images/sweetheart-gift.png', preview: '/assets/ecommerce/covers/sweetheart-gift.webp', thumbnail: '/assets/ecommerce/covers/sweetheart-gift-400.webp', previewWidth: 850 },
      { type: 'video', title: '日语创意宣传短视频', src: '/assets/ecommerce/videos/product-01.mp4', preview: '/assets/ecommerce/covers/product-01.webp', thumbnail: '/assets/ecommerce/covers/product-01-400.webp', previewWidth: 584, videoFit: 'cover' },
      { type: 'video', title: '甜点捏捏乐产品展示视频', src: '/assets/ecommerce/videos/product-02.mp4', preview: '/assets/ecommerce/covers/product-02.webp', thumbnail: '/assets/ecommerce/covers/product-02-400.webp', previewWidth: 506 },
      { type: 'video', title: 'Merilux 捏捏乐实物展示视频', src: '/assets/ecommerce/videos/product-03.mp4', preview: '/assets/ecommerce/covers/product-03.webp', thumbnail: '/assets/ecommerce/covers/product-03-400.webp', previewWidth: 506 },
    ],
    sections: [
      ['捏捏乐盲盒直播', '团队设计、定制生产捏捏乐盲盒，通过 TikTok 直播销往日本。我配合日语主播，开播前核对链接、价格和库存，直播时切换商品、回复评论并监控实时数据。'],
      ['制作产品图和产品短视频', '我负责产品海报、商品详情图的制作，以及参与策划、拍摄和剪辑产品宣传短视频，配合促销内容引导观众进入直播间。'],
      ['用滞销系列做阶梯赠品', '部分系列备货过多，占用了热销款的补货资金。我提出满 3,000、6,000、9,000 日元分别赠送 1、2、3 件的方案，从积压品类中选赠品，并通过直播和短视频推广。活动后，单次购买 2–3 件的情况明显增加，积压库存也得到消化。'],
    ],
  },
  {
    id: 'social-media',
    name: '个人自媒体运营',
    context: '抖音 × 小红书 · 考研咨询',
    date: '2026.05 — 2026.07',
    cardDescription: '直播、图文数据截图',
    description: '从备考笔记到直播连麦，我在抖音和小红书积累了 12 万次以上浏览，累计服务 60 多名付费用户。',
    metrics: [['12 万+', '图文累计浏览'], ['50–70 人', '单场直播新增粉丝'], ['60+', '付费咨询用户']],
    imageTitle: '运营截图',
    works: [
      { type: 'image', title: '直播场次与数据', src: '/assets/social-media/images/livestream-stats.jpg', preview: '/assets/social-media/covers/livestream-stats.webp', thumbnail: '/assets/social-media/covers/livestream-stats-400.webp', previewWidth: 850, aspectRatio: 1200 / 2072 },
      { type: 'image', title: '管综备考经验图文 · 2.8 万浏览', src: '/assets/social-media/images/exam-tips.jpg', preview: '/assets/social-media/covers/exam-tips.webp', thumbnail: '/assets/social-media/covers/exam-tips-400.webp', previewWidth: 850, aspectRatio: 1200 / 2515 },
      { type: 'image', title: '暨大 MPAcc 上岸分享 · 5.7 万浏览', src: '/assets/social-media/images/admission-post.jpg', preview: '/assets/social-media/covers/admission-post.webp', thumbnail: '/assets/social-media/covers/admission-post-400.webp', previewWidth: 850, aspectRatio: 1200 / 2496 },
      { type: 'image', title: '考研成绩与择校答疑 · 2.5 万浏览', src: '/assets/social-media/images/score-post.jpg', preview: '/assets/social-media/covers/score-post.webp', thumbnail: '/assets/social-media/covers/score-post-400.webp', previewWidth: 850, aspectRatio: 1200 / 2517 },
    ],
    sections: [
      ['从备考问题入手', '考研如何选学校？不同阶段怎么安排学习？我围绕备考规划、学习方法和择校这三类问题，在抖音和小红书持续发布图文笔记。'],
      ['直播实时答疑', '我在抖音直播分享考研知识，实时回答评论区的提问，邀请有个性化问题的同学连麦。单场直播新增粉丝 50–70 人，账号粉丝达到 1,000 人以上。'],
      ['从连麦试聊到付费咨询', '先通过公开内容回答共性问题，再用连麦了解个人情况，通过私信跟进有进一步需求的同学，累计为 60 多名用户提供付费咨询。'],
    ],
  },
  {
    id: 'campus',
    name: '校园实践',
    context: '短视频创作 · 校园活动',
    date: '2021.09 — 2025.06',
    cardDescription: '物产中大“数据赋能型”共享中心内部控制优化--AI视频',
    description: '独立承担英文翻译、文稿润色和配音，团队作品获“用外语讲好中国故事”优秀短视频大赛二等奖。',
    metrics: [],
    videoTitle: '专业实践视频',
    works: [
      { type: 'video', title: '数据资产入表与财务流程讲解', src: '/assets/campus/videos/campus-film.mp4', preview: '/assets/campus/covers/campus-film.webp', thumbnail: '/assets/campus/covers/campus-film-400.webp', previewWidth: 960, aspectRatio: 960 / 544 },
    ],
    sections: [],
  },
]

export const skillGroups = [
  { title: '产品设计', description: '从竞品分析、需求文档到交互原型', tools: 'Figma · 墨刀 · 飞书' },
  { title: '运营与增长', description: '熟悉网络热点，具备电商、产品运营以及自媒体经验，有图文撰写、产品图以及视频制作能力', tools: 'PS、剪映、即梦' },
  { title: '数据分析', description: '具备良好的数据敏感度和处理、分析能力', tools: 'SQL · Python · Excel · Power BI' },
  { title: 'AI辅助工作', description: '熟悉各种主流AI/Agent工具，善于使用AI解决问题', tools: 'GPT、Codex、Claude code' },
]
