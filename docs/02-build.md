[课程首页](../README.md) · [上一课](01-start.md) · 第 2 课 / 共 3 课

# 兴趣卡源码入门，用 HTML 和 JavaScript 做一个点亮拆信模板

先做一个只有一颗星的版本。用纯文本编辑器新建 `my-card.html`，粘贴下面整段，保存成 UTF-8，再用浏览器打开。文件名结尾要是 `.html`，留意系统有没有偷偷加上 `.txt`。

```html
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>我的第一颗星</title>
<button id="star">☆ 点我拆信</button>
<p id="letter" hidden>生日快乐！今天换我给你留草莓。</p>
<script>
  const star = document.querySelector('#star')
  const letter = document.querySelector('#letter')
  star.onclick = () => {
    star.textContent = '★ 已点亮'
    letter.hidden = false
  }
</script>
</html>
```

刷新时信藏着，点击才显示。试着把「草莓」改成「最后一口冰淇淋」，保存文件，刷新再点。这就是最小的一次改版。

## 加到三颗星，怎么防止同一颗点三遍？

用浏览器打开解压目录下的 [examples/first-card.html](../examples/first-card.html)，再用文本编辑器打开同一个文件。页面上有三个按钮，代码里有三行 `class="star"`。每个按钮代表一颗独立的星。

如果每点一下就把数字加一，左边那颗连点三次就能拆信。我们想数的是亮了几颗，于是把点过的按钮放进一个 `Set`。同一个按钮放多少次，集合里都只有一份。

```js
const lit = new Set()
stars.forEach(star => star.onclick = () => {
  lit.add(star)
  draw()
})
```

`draw()` 每次重新画页面。找到下面这行，读成「只要点亮的数量和星星总数不同，就藏好信纸」。

```js
document.querySelector('#letter').hidden = lit.size !== stars.length
```

重玩时用 `lit.clear()` 清空集合，再画一次。你可以先只点右边那颗，再点中间，最后点左边，顺序不影响结果。

## 小作业，改成四人毕业纪念卡

复制 `examples/first-card.html`，把副本命名为 `graduation.html`。只改副本里的四处。

1. 搜索 `点亮三颗星`，改成「四个人，四颗星」。
2. 在右星按钮的下一行加上这一行。`aria-label` 是给读屏软件读的名称。

   ```html
   <button class="star" aria-label="第四颗星" aria-pressed="false">☆</button>
   ```

3. 搜索 `今天换我`，把整句话换成「明年今天，还是校门口那家面馆见。」
4. 搜索 `#ffe096`，改成薄荷绿 `#84edcc`。

保存刷新。初始进度应该自己变成 **0 / 4**。点亮三颗时，信还藏着。第四颗亮起，才出现面馆那句话。数字会跟着按钮总数走，因为代码读取的是 `stars.length`。

## 完整版如何保存成一个 HTML？

打开 [index.html](../index.html)，搜索 `cloneNode(true)`。完整版用 `aria-pressed` 记录每颗星的状态。保存时，它先用 `textContent` 写入祝福，再复制页面，去掉编辑区，把副本里的星星和信纸复位，最后把副本存成文件。这样你可以先读一遍，朋友打开时依然从零开始。

想把这套玩法放进抖音？继续看[第 3 课，抖音工程与真机预览](03-douyin.md)。
