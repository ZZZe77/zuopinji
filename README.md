# 王志谦 · 产品与运营作品集

采用 React、Vite 和 TypeScript，包含单页作品集和三个项目详情页。导航栏最大宽度 1700px，内容区最大宽度 1560px。窄屏自动切换折叠菜单。

## 本机预览

首次在新电脑使用时，安装 Node.js 22 或更高版本并运行 `npm ci`。在项目目录启动开发服务。

```sh
npm run dev -- --host 127.0.0.1 --port 5186
```

浏览器打开 http://127.0.0.1:5186/ 。如果端口已被占用，以终端显示的地址为准。

- `npm run typecheck` 检查 TypeScript 类型。
- `npm run build` 构建到 build 目录。
- `npm run preview` 预览构建结果。

## 替换内容

- 简历数据、联系方式和项目文案集中在 `src/data/portfolio.ts`。个人介绍与工作经历在 `src/pages/HomePage.tsx`，首屏在 `src/components/Hero.tsx`。
- 个人简介的头像为 `public/assets/avatar/zhiqian.webp`，首屏右侧背景图为 `public/assets/hero-sculpture.webp`，均提供响应式 WebP 尺寸。首页中的雕塑图会被提前请求，屏幕外的头像按需加载。
- `public/assets/ambient.webm` 是贯穿首页和项目详情的无声背景视频，`ambient.webp` 是静态封面。全站共用播放器，在主图加载后开始播放，可通过右下角按钮暂停。系统开启减少动态效果时，默认仅加载静态封面。
- 开场、滚动揭幕和卡片错峰进场使用 GSAP，由 IntersectionObserver 在内容接近视口时触发。ScrollTrigger 仅在桌面端首页动态加载，用于连续视差。动画集中在 `src/lib/portfolioMotion.ts`。
- 简历原件在 `public/assets/resume/wang-zhiqian.pdf`，首页和底部联系页均可下载。
- 布局和响应式样式在 `src/styles/index.css`。

作品原图、视频和预览图均存储在对应项目目录。将素材加入 `src/data/portfolio.ts` 中对应项目的 `works` 数组，填写类型、标题、原始文件路径和预览图路径，首页和详情页即可同步展示。可选填 400px 缩略图路径（`thumbnail`）和预览图宽度（`previewWidth`），浏览器按显示尺寸选择。原始视频在主动播放时请求，原图在点击查看时加载。没有作品素材时显示项目文字介绍。

| 项目 | 素材目录 |
| --- | --- |
| TikTok 跨境电商运营 | public/assets/ecommerce/ |
| 个人自媒体运营 | public/assets/social-media/ |
| 校园实践 | public/assets/campus/ |

## 发布前

网站包含电话、邮箱及完整 PDF 简历。对外发布前请确认公开范围。仅部署 build 目录，并将未匹配的路径回退到 index.html，以支持直接访问和刷新 /projects/ecommerce 等详情页。

