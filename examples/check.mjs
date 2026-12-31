import assert from 'node:assert/strict'
import { createStars } from './stars.ts'

const card = createStars()
assert.equal(card.snapshot().count, 0)
card.tap('left')
assert.equal(card.tap('left').count, 1)
assert.equal(card.tap('right').opened, false)
assert.equal(card.tap('middle').opened, true)
assert.equal(createStars().snapshot().count, 0)
assert.deepEqual(card.reset(), { lit: [], count: 0, opened: false })
console.log('通过：重复点击、三颗拆信、独立实例、重玩归零')
