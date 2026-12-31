# 抖音兴趣卡开发教程 · 从 0 到 1 实现互动生日信

> 这是[《抖音兴趣卡与抖音小站 · 从 0 到 1》](https://github.com/CryoThrust/douyin-interest-card-station)的 **A 路线实战**。第一次做，先[打开第 1 课](https://oakai.asia/rr-card/guide/#first)，再学[把生日信做成兴趣卡](https://oakai.asia/rr-card/guide/#a1)。

「三颗星的生日信」是一套面向初学者的开源交互示例。读者点亮三颗不同的星星后才能拆信。围绕这一条规则，教程分别演示如何导出离线网页、管理交互状态，以及将同一套规则接入抖音卡面组件。

[在线体验](https://oakai.asia/rr-card/guide/letter.html)　·　[下载源码 ZIP](https://github.com/CryoThrust/three-star-letter/archive/refs/heads/main.zip)　·　[平台适配指南](docs/03-douyin.md)　·　[MIT 许可](LICENSE)

<img src="docs/demo.gif" width="300" alt="网页版实录。依次点亮三颗星后，信封展开，显示生日祝福。">

> **项目范围**　绒绒卡铺维护的非官方教程。网页示例可离线运行，不依赖第三方库。平台章节提供移植参考，仓库不包含可直接提交抖音审核的完整工程。

## 快速开始

1. 下载并解压源码包，用浏览器打开根目录的 `index.html`。只体验交互时，可直接打开[网页版](https://oakai.asia/rr-card/guide/letter.html)。
2. 展开「写一封自己的信」，修改留言并选择「预览」。确认内容后选择「保存生日信」。
3. 在浏览器中打开导出的 `三颗星的生日信.html`。初始进度应为 **0 / 3**，页面不再显示编辑入口。

连续点击同一颗星三次，进度应保持 **1 / 3**。点亮其余两颗星后显示留言。选择「再拆一次」可重置本轮状态。

## 教程导航

| 章节 | 适用场景 | 完成标准 |
| --- | --- | --- |
| [01　制作与导出](docs/01-start.md) | 首次制作互动贺卡，无需编程经验 | 能独立编辑、保存并离线重放 |
| [02　交互设计与状态管理](docs/02-build.md) | 学习 HTML、JavaScript 与事件处理 | 将三颗星改为四颗，重复点击不增加进度 |
| [03　抖音兴趣卡工程适配](docs/03-douyin.md) | 已具备创作权限，需要接入平台工程 | 核对项目、迁移规则，并按清单验证卡面和落地页 |

## 源码结构与验证范围

| 文件 | 职责 | 验证情况 |
| --- | --- | --- |
| [`index.html`](index.html) | 内嵌 SVG、留言编辑、预览和 HTML 导出 | 已在 Chrome 验证导出、空输入、特殊字符和重玩 |
| [`examples/first-card.html`](examples/first-card.html) | 用集合去重，独立演示点亮、揭晓和复位 | 已验证三颗星及四颗星变体 |
| [`examples/stars.ts`](examples/stars.ts) | 无界面依赖的 TypeScript 状态模块 | 通过独立脚本测试 |
| [`examples/check.mjs`](examples/check.mjs) | 测试去重、揭晓、实例隔离与复位 | 在 Node.js 26.8.2 执行通过 |
| [卡面组件片段](docs/03-douyin.md) | 演示 React 与 Taro 的接入方式 | 尚未在抖音沙箱或真机验证 |

网页示例与 TypeScript 模块是两种独立实现。运行网页无需安装 Node.js。若要复查模块逻辑，请在支持直接执行 TypeScript 的 Node.js 环境中进入仓库根目录，运行以下命令。

```sh
node examples/check.mjs
```

预期输出为 `通过：重复点击、三颗拆信、独立实例、重玩归零`。该脚本不覆盖浏览器下载行为、平台组件或发布流程。

## 隐私与分发

- 留言以明文保存在导出的 HTML 中。拆信只控制显示时机，任何持有文件的人都能查看源码。请勿写入敏感信息或将私人信件提交到公开仓库。
- 示例不上传留言，不提供云端托管或远程撤回。部分聊天工具会限制 HTML 附件或关闭脚本执行。
- 本仓库原创代码、教程、插图与演示采用 [MIT 许可](LICENSE)。复制和分发时应保留版权及许可声明。第三方工具与平台服务适用其各自条款。

## 反馈

提交 [Issue](https://github.com/CryoThrust/three-star-letter/issues) 时，请附上章节或文件名、运行环境、最短复现步骤、预期结果和实际结果。使用虚构留言复现，截图请遮盖账号、二维码和项目链接。

更多案例见[绒绒卡铺制作指南](https://oakai.asia/rr-card/guide/)，包括[默契问答](https://oakai.asia/rr-card/guide/quiz.html)和[照片翻牌](https://oakai.asia/rr-card/guide/memory.html)。
