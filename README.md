# 抖音兴趣卡从 0 到 1 教程 · 三颗星的生日信

**抖音兴趣卡怎么做？** 先做一张点亮三颗星才能拆开的生日贺卡。你可以不写代码换一句祝福，也可以从一个 HTML 文件开始学，再把玩法带进抖音创作者中心的工程。

**[直接试玩](https://oakai.asia/rr-card/guide/letter.html) · [下载全部源码 ZIP](https://github.com/CryoThrust/three-star-letter/archive/refs/heads/main.zip) · [从第一课开始](docs/01-start.md) · [抖音真机预览指南](docs/03-douyin.md)**

<img src="docs/demo.gif" width="320" alt="网页实录，依次点亮左、中、右三颗星，信封打开，出现一起去看海的生日祝福">

这是绒绒卡铺编写的非官方兴趣卡教程。动图和试玩展示的是独立网页原型。源码免费，可离线运行。要在抖音发布，还需适配平台工程、本人确认并通过审核。

## 第一次做，先改这句话

打开试玩，点「写一封自己的信」，粘贴下面这句，点「预览」。

> 今天不用帮我占座啦。靠窗那桌我占好了，蛋糕在等你。

点「保存生日信」，用浏览器打开下载的 HTML 文件。连续点三下左边那颗星，进度应该停在 **1 / 3**。再点另外两颗，刚才写的句子就出现了。

## 你想做到哪一步？

| 你想做的事 | 跟着做 | 做完能看到什么 |
| --- | --- | --- |
| 不会写代码，想先做一张卡 | [01 · 下载、改字、保存](docs/01-start.md) | 一份能断网重玩的生日信 |
| 想看懂兴趣卡源码，做自己的模板 | [02 · 从空白网页到三颗星](docs/02-build.md) | 一个极简版本，能换主题、重玩，还能改成四颗星 |
| 想用 AI 做抖音兴趣卡 | [03 · 用 interest-card-cli 创建工程、适配和真机预览](docs/03-douyin.md) | 一段可复制的提示词、卡面接入示例和手机检查表 |

## 哪个文件能直接用？

- [index.html](index.html) 是完整的 HTML 生日贺卡模板。原生 HTML、CSS、JavaScript 和 SVG 都在里面，不用装依赖。用 Tab 选择星星，回车也能点亮。
- [examples/first-card.html](examples/first-card.html) 只保留点击、计数、拆信和重玩。第一次读代码，建议先看它。
- [examples/stars.ts](examples/stars.ts) 把点星规则单独提出来，供平台工程参考。[check.mjs](examples/check.mjs) 用来检查这部分逻辑。网页和 TypeScript 练习可以分开使用。

**遇到问题？** 在 [Issues](https://github.com/CryoThrust/three-star-letter/issues) 写明你做到第几步、设备和浏览器、预期与实际现象。请用示例文字复现，不要贴私人留言、账号信息、登录二维码或真实项目链接。

## 使用范围

保存的信件是普通 HTML，查看源码就能读到留言。只向信任的人发送，部分聊天工具会限制 HTML 附件。这里没有云端分享服务、跟踪脚本或抖音发布接口。

本仓库的原创代码、插图、演示和教程采用 [MIT 许可](LICENSE)。修改、使用或分发时请保留版权和许可声明。平台工具和第三方服务适用各自的规则。

更多玩法见[绒绒卡铺制作指南](https://oakai.asia/rr-card/guide/)，包括[朋友默契问答](https://oakai.asia/rr-card/guide/quiz.html)和[照片回忆翻牌](https://oakai.asia/rr-card/guide/memory.html)。
