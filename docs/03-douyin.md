[课程首页](../README.md) · [上一课](02-build.md) · 第 3 课 / 共 3 课

# 抖音兴趣卡怎么做？从网页原型到 interest-card-cli 真机预览

前两课做出了能离线打开的贺卡。这一课把「点亮三颗不同的星才拆信」带进抖音工程。先让三颗星在卡面上点得动，再处理画面、封面和发布。

> 本文按 `@open-dy/interest-card-cli` 0.1.27 随包说明和命令帮助整理。示例的网页和独立计数逻辑已在本地测试。下面的卡面接入片段还没有在抖音沙箱和真机验证。平台模板和账号权限可能不同，以本人账号和当前工程说明为准。

## 1. 先选对入口

**只是想做一张生日卡送人？** 到[第一课](01-start.md)保存 HTML 就够了。下面的操作需要电脑、自己的抖音账号和相应的创作权限。新建项目可能占用名额。

**想做抖音作品？** 打开[抖音创作者中心](https://creator.douyin.com/creator-micro/ai-application/creator?_withType=true&space=%22ai_ext_personal%22)，用自己的账号确认是否有项目入口。这里的「卡面」指读者先看到、可以点击的画面，「落地页」是进入作品后看到的页面。你在浏览器里打开的 HTML 没有这两层平台结构，不能把整个 ZIP 直接当成抖音工程上传。

## 2. 在电脑上准备一个练习工程

已经安装 `interest-card-cli` 的读者直接检查版本。第一次安装需要 [Node.js](https://nodejs.org/zh-cn/download) 和它附带的 `npx`。先核对[工具包名称和来源](https://www.npmjs.com/package/@open-dy/interest-card-cli)，再在终端运行安装命令。安装会启动登录流程，只在官方页面确认。

```sh
npx -y @open-dy/interest-card-cli@beta install
```

```sh
interest-card-cli upgrade --check --json
interest-card-cli list --json
```

如果提示有新版，先按工具提示升级再继续。列表里有可用于练习的空白项目，就记下它的 ID，跳过新建。请勿拿正在运营的作品练手。

**只有确定要占用一个新项目时**，才单独运行下面这条命令一次。

```sh
interest-card-cli create --blank --name "三颗星的生日信" --json
```

等创建完成，记下返回的项目 ID。若仍在初始化，用 `interest-card-cli create status --project 项目ID --wait --json` 查询原任务。遇到 `CARD_CREATE_NOT_ALLOWED`，先看返回的权限或名额说明，别重复创建。

把下面的 `项目ID` 换成实际值。`my-star-card` 要用新目录，和下载的教程文件夹分开。

```sh
interest-card-cli pull 项目ID ./my-star-card --json
cd my-star-card
interest-card-cli status --json
```

核对项目名和 ID，再动手。`pull` 取回工程，`push` 会同步到这个项目。不要把 `.dycard` 目录、登录凭据或预览二维码提交到公开仓库。

## 3. 把点击规则接到卡面

先读拉取工程里随附的开发说明，并查看 `config/card-routing.json`。新建的个人页作品按 `post` 模板走，旧版卡的结构可能不同。给 AI 的任务可以直接用下面这段，附上 [stars.ts](../examples/stars.ts) 的内容。只在自己允许它编辑的练习工程中使用。

```text
请先核对当前项目名、模板类型和项目自带的开发规范。只修改这个练习工程。
做一张「三颗星的生日信」。卡面要有信封、三个能独立点击的星星和 0 / 3 进度。
复用 stars.ts 的规则，同一颗星点三次仍算一颗，亮过的星要填实。
集齐三颗，在当前卡面显示「你的愿望我记得。等下一次晴天，我们一起去看海。」
点「再拆一次」恢复初始状态。落地页提供完整的重玩体验，使用同一句固定祝福。
按工程规范处理沉浸式安全区、卡面和落地页入口。不要使用浏览器 DOM、文件下载、输入框或站外链接。
完成后列出改了哪些文件、如何测试。先停在本地，不要自行同步、提审或发布。
```

### 想自己写代码，可以从这一段开始

在工程里找到实际渲染卡面的组件。把 [stars.ts](../examples/stars.ts) 复制到该组件旁边。下面是适用于 React 和 Taro 模板的**组件片段**，保留模板原有入口、安全区和生命周期。在已有页面中引入并渲染 `<StarLetter />`，按模板样式给星星留足点击空间。

```tsx
import { useState } from 'react'
import { View, Text } from '@tarojs/components'
import { createStars } from './stars'

export function StarLetter() {
  const [card] = useState(() => createStars())
  const [state, setState] = useState(() => card.snapshot())
  const ids = ['left', 'middle', 'right'] as const
  return (
    <View>
      <Text>已点亮 {state.count} / 3</Text>
      {ids.map(id => (
        <View key={id} onClick={() => setState(card.tap(id))}>
          <Text>{state.lit.includes(id) ? '★' : '☆'}</Text>
        </View>
      ))}
      {state.opened && (
        <View>
          <Text>你的愿望我记得。等下一次晴天，我们一起去看海。</Text>
          <View onClick={() => setState(card.reset())}><Text>再拆一次</Text></View>
        </View>
      )}
    </View>
  )
}
```

在网页里，你操作的是按钮。在这里，每个点击都把星星的名字交给 `card.tap`，再把最新进度交给 `setState` 重画。每个卡面单独创建自己的 `card`，避免第二张卡一打开就继承第一张的进度。

只想检查计数规则时，可以在**教程仓库根目录**用支持直接运行 TypeScript 的 Node.js 执行 `node examples/check.mjs`。这项测试只验证计数、拆信和重玩。

## 4. 同步、校验，再拿自己的手机试

回到 **my-star-card 工程目录**，逐行执行。先用 `status` 核对目标和改动，确认要同步到自己的练习项目才执行 `push`。任何一步报错都先停下看提示。

```sh
interest-card-cli status --json
interest-card-cli push --message "实现三颗星拆信和重玩" --json
interest-card-cli verify --full --json
interest-card-cli preview --json
```

`verify` 通过后再试 `preview`。用本人手机扫描工具返回的预览码。默认预览个人页作品，旧版卡请先查本机的 `interest-card-cli help`。

- [ ] 首屏三颗星都能点，没有被顶部或底部控件挡住。
- [ ] 左、左、右只亮两颗。点中间，才出现信纸。
- [ ] 点「再拆一次」回到 0 / 3。换一个顺序也能拆信。
- [ ] 进入落地页可以完整再玩一遍，返回时画面和操作正常。

**手机还是旧画面？** 先用 `status` 核对项目和未同步文件。若已同步，确认 `verify` 结果和预览码来自同一个项目，再重新生成预览码。网页能跑、卡面却空白时，先检查是否把 `document`、`window` 或网页下载逻辑带进了卡面。

## 5. 想正式发布，还差什么？

预览码用于体验。正式发布前，按当前项目要求检查封面、背景音乐使用权、素材授权、卡面和落地页。运行 `interest-card-cli publish check --json` 查看缺项，按提示修复后用 `interest-card-cli precheck --json` 做预检。

本课到预览和检查为止。决定送审时，请本人核对作品、可见范围和平台提示。首次投稿可能要求本人确认，后续版本可能直接提交。审核结果以平台为准。别把登录或确认链接发给他人。

[返回课程首页](../README.md) · [重玩网页版](https://oakai.asia/rr-card/guide/letter.html)
