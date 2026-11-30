# Macondo Companion (zh-Hans) ·《百年孤独》伴读

一个帮助阅读加西亚·马尔克斯《百年孤独》的单页网站。七代人、二十章、反复使用的名字，在这里按人物、关系、时间和地点重新整理，读的时候随时可以查。

A Simplified Chinese single-page reading companion for Gabriel García Márquez's *One Hundred Years of Solitude* (Chinese edition, Fan Ye's translation). It maps the Buendía family's seven generations by person, relationship, time and place.

> 本站包含全书情节。This site contains spoilers for the whole novel.

## 页面

| 页面 | 内容 |
| --- | --- |
| 总览 | 封面、七代代表人物与各页面入口 |
| 书中人物 | 三个视图：按代际排列的人物群像、七代家谱（婚姻、情人、收养、乱伦、拒婚）、每个人物的身份说明与第一人称自述；另有共用名字的人物对照和几条值得单独看的线 |
| 生卒对照 | 28 位主要人物按估算年份画出生卒，全部与乌尔苏拉的一生对齐比较 |
| 事件地图 | 马孔多镇与布恩迪亚宅示意图、哥伦比亚加勒比海岸真实地图、人物去过的世界各地；地点说明附历史原型 |
| 大事年表 | 40 件大事，按章节分组，可按类型和人物筛选 |
| 逐章导读 | 二十章的梗概与阅读提示 |
| 书中意象 | 冰、猪尾巴、羊皮卷、小金鱼等反复出现的意象 |

## 使用

`index.html` 是构建好的完整页面，不依赖任何服务器，直接用浏览器打开即可，也可以直接部署到 GitHub Pages（Settings → Pages → 选择 main 分支根目录）。

页面唯一的外部请求是 Google Fonts 的思源宋体，加载失败时会退回系统字体。

## 修改与构建

源文件在 `src/`：

- `data.js`：人物、关系、事件、章节、自述、地点、意象等全部内容
- `app.js`：各页面的渲染逻辑
- `map.js`：事件地图
- `portraits.js`：人物头像与意象图标（SVG 绘制）
- `geo.js`：海岸线与世界地图轮廓（由 `tools/make-geo.js` 生成）
- `style.css`：样式，含浅色与深色主题

修改后运行：

```bash
python3 build.py
```

它会把 `src/` 里的文件内联合并成 `index.html`。

如需重新生成地图轮廓：

```bash
npm install world-atlas@2.0.2 topojson-client@3.1.0
node tools/make-geo.js
python3 build.py
```

## 关于内容

- 人名沿用范晔译本（南海出版公司）。
- 梗概、人物说明和第一人称自述均为本站原创改写，不是原文摘录。
- 年份为估算：小说几乎不给年份，这里以 1928 年车站屠杀、1902 年尼兰迪亚和约和乌尔苏拉去世时的年龄为锚点推算，误差可达数年。
- 马孔多镇与布恩迪亚宅的布局是依书中描写推想的示意图，原书没有附图。
- 人物头像与意象图标为原创 SVG 插图，依据书中描写的标志性特征绘制，与任何影视改编无关。

## 免责声明

本项目是读者自发制作的非官方伴读资料，与作者、作者遗产管理方、出版社及任何影视改编方均无关联。《百年孤独》原著及译本版权归各自权利人所有。本仓库不包含原书文本。

This is an unofficial fan-made reading aid. It is not affiliated with or endorsed by the author's estate, the publishers, or any adaptation. The novel and its translations remain the property of their respective rights holders. No text of the book is included in this repository.

## 资料来源

- 加西亚·马尔克斯《百年孤独》，范晔译，南海出版公司
- [Wikipedia: One Hundred Years of Solitude](https://en.wikipedia.org/wiki/One_Hundred_Years_of_Solitude)
- [History.com: The Real Massacre Behind ‘One Hundred Years of Solitude’](https://www.history.com/articles/banana-massacre)
- [Modern Farmer: The Banana Massacre](https://modernfarmer.com/2014/07/latest-old-time-farm-crime-banana-massacre/)
- [Zapruder World: Remembering the Masacre de las Bananeras](https://zapruderworld.org/?p=2199)
- [EBSCO Research Starters: One Hundred Years of Solitude](https://www.ebsco.com/research-starters/literature-and-writing/one-hundred-years-solitude-gabriel-garcia-marquez)
- [LitCharts: One Hundred Years of Solitude Summary](https://www.litcharts.com/lit/one-hundred-years-of-solitude/summary)
- 地图数据：[Natural Earth](https://www.naturalearthdata.com/)（公有领域），经 [world-atlas](https://github.com/topojson/world-atlas) 转换

## 许可

- 代码（`build.py`、`tools/`、`src/` 中的程序部分）：MIT License，见 `LICENSE`
- 原创文字与插图：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
