[教程首页](../README.md)　/　[上一章](01-start.md)　/　02 交互设计与状态管理　/　[下一章](03-douyin.md)

# 用 JavaScript 实现三颗星拆信交互

本章从一个按钮开始，逐步加入去重、条件显示和重置。最终交互遵循一条规则。只有全部星星都被点亮，信纸才可见。同一颗星被点击多次，只计一次。

## 1. 建立最小示例

用纯文本编辑器新建 `my-card.html`，将下面的内容以 UTF-8 编码保存，用浏览器打开。请确认实际文件扩展名为 `.html`。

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

`hidden` 控制信纸的初始可见性。点击按钮时，程序更新按钮文案并移除信纸的隐藏状态。刷新页面后，信件应重新折叠。

## 2. 从一次点击扩展到多个目标

用浏览器和编辑器分别打开 [`examples/first-card.html`](../examples/first-card.html)。`stars` 存储全部星星按钮，`lit` 存储已点亮的按钮。JavaScript 的 `Set` 只会保存同一对象一次，因此重复点击不会改变集合大小。

```js
const lit = new Set()
stars.forEach(star => star.onclick = () => {
  lit.add(star)
  draw()
})
```

每次交互后，`draw()` 根据集合内容统一更新星形、`aria-pressed`、进度和信纸可见性。显示条件取决于目标总数，代码无需固定为三颗。

```js
document.querySelector('#letter').hidden = lit.size !== stars.length
```

| 用户操作 | 已点亮的目标 | 进度 | 信纸 |
| --- | --- | --- | --- |
| 首次打开 | 无 | 0 / 3 | 隐藏 |
| 点击左星两次 | 左 | 1 / 3 | 隐藏 |
| 点击右星 | 左、右 | 2 / 3 | 隐藏 |
| 点击中星 | 左、右、中 | 3 / 3 | 显示 |
| 选择「再拆一次」 | 无 | 0 / 3 | 隐藏 |

复位时调用 `lit.clear()` 后再执行 `draw()`。只清除进度文字会留下旧状态，下一次点击仍可能直接拆信。

## 3. 扩展练习 · 四人毕业纪念卡

复制 `examples/first-card.html`，把副本命名为 `graduation.html`。只改副本里的四处。

1. 搜索 `点亮三颗星`，改成「四个人，四颗星」。
2. 在右星按钮的下一行加上这一行。`aria-label` 是给读屏软件读的名称。

   ```html
   <button class="star" aria-label="第四颗星" aria-pressed="false">☆</button>
   ```

3. 搜索 `今天换我`，把整句话换成「明年今天，还是校门口那家面馆见。」
4. 搜索 `#ffe096`，改成薄荷绿 `#84edcc`。

保存并刷新。初始进度应为 `0 / 4`。点亮任意三颗星后信纸仍隐藏，点亮第四颗后显示新留言。若页面仍显示 `0 / 3`，请确认新增按钮带有 `class="star"`，并且位于查询按钮的脚本之前。

## 4. 完整版的导出流程

完整示例 [`index.html`](../index.html) 通过 `aria-pressed` 标记点亮状态。编辑者可直接预览拆信效果，因此导出时需要还原收信人应看到的初始界面。搜索 `cloneNode(true)` 可以定位导出逻辑。

1. 校验输入，使用 `textContent` 写入留言。尖括号等字符按普通文本显示。
2. 复制文档，移除副本中的编辑区，复位所有星星，隐藏信纸和重玩按钮。
3. 将副本序列化为 HTML，通过 `Blob` 和临时下载地址保存文件。收信版再次加载时，根据星星状态重新计算进度。

验证时建议在预览状态导出。原窗口应保持可编辑，新文件应从 `0 / 3` 开始，且保留刚刚输入的文字。

[继续学习抖音兴趣卡工程适配 →](03-douyin.md)
