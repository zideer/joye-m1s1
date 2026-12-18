# joye-m1s1

《佳宜时光》初一上学期（M1-S1），35 篇原创儿童校园成长故事。初中篇第一册，骨架来自 joye-g6s2。

## 这一册讲什么

- 九月一日，青禾初级中学门口的分班榜：四叶草小队六个人，分进六间教室——恒之一班、子默二班、程野四班、佳宜五班、清和六班、依菡八班。老队员从此只在食堂二楼、放学路上和运动会上碰头。
- 新朋友一个一个来：同桌何棠跑四百米像一阵风，学习委员秦朗“慢一点，看第二行”，后桌罗一鸣从秦朝讲到清朝，文娱委员江小鸥一开口全班就安静。
- 军训、班干部竞选、第一次月考的滑铁卢、运动会入场式与四百米、值日扫法桐落叶、一二·九合唱、冬至、元旦、第一场雪、期末、寒假。
- 弟弟于清华从三岁三个月长到三岁七个月，问题本写到第四册：中秋留半块月饼，冬至把饺子包成小船，看姐姐成绩单说“9 比 3 大，姐姐赢”。他参与的篇目不多，但每一篇都在。
- 初中的第一课不是数学，是“分开不是走散”：朋友分进了六间教室，友情怎么接着长。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5185
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4185
```
