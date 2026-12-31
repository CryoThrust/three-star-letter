// 纯逻辑示例。每张卡各调用一次 createStars()，不依赖浏览器或平台接口。
export function createStars() {
  const ids = ['left', 'middle', 'right'] as const
  type Star = typeof ids[number]
  const lit = new Set<Star>()
  function snapshot() {
    return { lit: [...lit], count: lit.size, opened: lit.size === ids.length }
  }
  return {
    snapshot,
    tap(id: Star) {
      if (ids.includes(id)) lit.add(id)
      return snapshot()
    },
    reset() {
      lit.clear()
      return snapshot()
    }
  }
}
