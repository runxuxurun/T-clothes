# T-clothes — 用户端 MVP

消费者端古着发现应用的首个可运行版本。只做买家侧：Discover 滑动发现、It's a Match、Item Details、My Types、Nearby、店铺详情（Shop Profile）和个人主页（Personal Profile）。商家端、账号、支付、真实 AI 试穿不在本阶段。

## 技术栈

- React 18 + TypeScript + Vite 5
- React Router（HashRouter，方便静态部署）
- CSS Modules + CSS 变量（设计令牌）
- 本地静态 JSON 数据 + localStorage 持久化
- 字体：Montserrat / Inter 通过 `@fontsource` 本地打包，无需联网加载

## 本地运行

```bash
npm install
npm run dev
```

打开终端里显示的地址（默认 `http://localhost:5173/`）。手机预览建议用浏览器开发者工具切到 390 × 844，或直接拖窄窗口；布局在桌面端居中显示移动宽度。

## 构建与部署

```bash
npm run build   # 类型检查 + 生产构建，输出到 dist/
npm run preview # 本地预览 dist/
```

`vite.config.ts` 已设置 `base: './'`，`dist/` 可直接放到 GitHub Pages 等任意子目录。路由使用 HashRouter，刷新不会 404。

## 发布到 GitHub Pages

仓库已配置 `npm run deploy`（基于 `gh-pages` 工具）。流程：

```bash
npm run build    # 先生成最新 dist/
npm run deploy   # 把 dist/ 发布到 gh-pages 分支
```

首次发布需要到 GitHub 仓库的 Settings → Pages，把 Source 设为 **Deploy from a branch**，分支选 `gh-pages`、目录选 `/ (root)`，保存后站点即可访问。若本机需代理才能访问 github.com，先在 PowerShell 里设置：

```powershell
$env:HTTPS_PROXY='http://127.0.0.1:7890'
npm run deploy
```

线上地址形如 `https://<用户名>.github.io/<仓库名>/`。

## 目录与素材替换

- `src/data/products.ts` — 商品数据（id、门店、名称、价格、尺码、平铺实测、成色、瑕疵、描述、图片、在售状态、试穿示例）
- `src/data/stores.ts` — 门店数据（名称、地址、营业时间、联系方式、导航链接、坐标）
- `src/data/user.ts` — 个人资料默认值
- `src/assets/` — 图片素材（从设计师 SVG 中提取的商品图、头像、火焰贴纸、门店头像）
- `src/index.css` — 品牌色、字体、圆角、按钮等设计令牌

替换素材时保持文件名，或同步修改 `src/data/*.ts` 里的 import。原始设计稿 SVG 在 `.design-preview/extracted/`（已加入 `.gitignore`，不会进构建）。

## 已实现（可用）

- Discover：单卡大图、触屏/鼠标跟手滑动与轻旋、阈值回弹、×/爱心按钮、点击进详情、撤销（恢复上一张及操作前收藏状态）、分类筛选、浏览到底的空状态
- It's a Match：右滑即收藏，左头像 + 右商品图 + 居中火焰贴纸，View Item Details / Keep Swiping / 关闭，可用时提供 AI Try-On
- Item Details：多图、价格、尺码、成色、店铺卡片、Size & Fit / Condition & Flaws / Description 折叠面板、Get Directions（打开 Google Maps 搜索）、已售出替代品
- My Types：双列真实收藏、分类筛选、取消收藏、售出区分、空状态、基于实际收藏标签的偏好分析（数据不足时不显示画像）
- Nearby：演示地图与列表联动（同编号同店）、5/10/15 mi 半径、搜索、主动定位（拒绝时回退 Davis, CA 演示位置）
- Shop Profile：店铺介绍、地址、营业时间、联系方式、路线、关注、分类筛选与商品网格
- Profile：仅 Personal Profile，头像、昵称、尺码、预算、风格、距离偏好、Saved Looks，可本地编辑
- AI Try-On：My Photo / Model Preview、本地照片预览、颜色选择、Save This Look、Try Another Item、推荐，全程仅本地
- 收藏 / 关注 / 个人资料持久化到 localStorage；存储不可用时内存态仍可用

## 演示与限制

- 商品、门店、营业时间、距离、库存均为**演示数据**，未核实真实库存；界面已用 “demo” 标注关键处
- Nearby 地图为**示意地图**，不反映实时位置、交通或库存
- AI Try-On 为**概念演示**，不做真实换装渲染，也不上传照片；未来可在此接入真实 API
- 联系方式、导航为演示占位，不构成真实商家合作
- 未实现：账号登录、实时库存、商家后台、在线交易、订阅与收费解锁联系方式

## 验证情况

- `npm run build` 通过（TypeScript 严格模式 + Vite 生产构建）
- 已在浏览器中核对 Discover / Item Details / My Types / Nearby / Shop Profile / Profile / AI Try-On 的渲染与文案
- 已实测 Like → It's a Match 联动与收藏回填
