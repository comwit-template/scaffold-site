import { expect, it } from 'vitest'
import { drawScaffold } from '@/lib/components/scaffold/geometry'
import { areaLabel, buildingLine, LARGEST, measure, meters, roundArea, SMALLEST } from '@/lib/site'
import { sampleData } from '@/lib/sample-site'

const rule = { floorHeight: 3, gap: 0.9 }

it('면적은 (둘레 + 여유 폭 × 8) × 높이로 어림한다', () => {
  // (42 + 7.2) × 15 = 738
  expect(measure({ width: 12, depth: 9, floors: 5 }, rule)).toEqual({
    around: 42,
    margin: 7.2,
    height: 15,
    area: 740,
  })
  expect(measure({ width: 10, depth: 10, floors: 2 }, { floorHeight: 4, gap: 0.5 }).area).toBe(350)
})

it('층 높이와 여유 폭을 고치면 면적이 따라 바뀐다', () => {
  const building = { width: 12, depth: 9, floors: 5 }
  const area = (change: Partial<typeof rule>) => measure(building, { ...rule, ...change }).area
  expect(area({ floorHeight: 3.5 })).toBe(860)
  expect(area({ gap: 1.2 })).toBe(770)
  // 폭과 깊이를 바꿔 적어도 둘레가 같아 면적이 같다.
  expect(measure({ width: 9, depth: 12, floors: 5 }, rule).area).toBe(area({}))
})

it('면적은 10m² 단위로 반올림하고 0이 되지 않는다', () => {
  expect(roundArea(738)).toBe(740)
  expect(roundArea(734)).toBe(730)
  expect(roundArea(2)).toBe(10)
})

it('화면에 적는 말', () => {
  expect(meters(7.2)).toBe('7.2')
  expect(meters(0.1 + 0.2)).toBe('0.3')
  expect(areaLabel(1240)).toBe('약 1240m²')
  expect(buildingLine({ width: 12, depth: 9, floors: 5, cover: true })).toBe('폭 12m · 깊이 9m · 5층 · 가림막')
})

it('그림은 층마다 비계 두 단과 맨 위 난간을 그리고, 층을 더해도 먼저 세운 단의 모양이 그대로다', () => {
  const draw = (floors: number) =>
    drawScaffold({ width: 12, depth: 9, floors, cover: false }, rule)
  const [five, six] = [draw(5), draw(6)]
  expect(five.near).toHaveLength(11)
  expect(six.near).toHaveLength(13)
  expect(six.near.slice(0, 10)).toEqual(five.near.slice(0, 10))
  expect(five.house.front).not.toBe(six.house.front)
})

it('가장 작은 건물부터 가장 큰 건물까지 좌표가 깨지지 않고 화면 안에 들어온다', () => {
  for (const sides of [SMALLEST, LARGEST, sampleData.content.scaffold.limit]) {
    const drawing = drawScaffold({ ...sides, cover: true }, rule)
    expect(JSON.stringify(drawing)).not.toMatch(/NaN|Infinity|null/)
    expect(drawing.scale).toBeGreaterThan(0)
    // 치수 글자도 잘리지 않는다. 글자는 휴대폰에서 47단위라 두 자리 층수의 폭이 100단위쯤 된다.
    const spot = ([x]: readonly number[]) => x * drawing.scale + drawing.x
    expect(spot(drawing.dimensions.floors)).toBeGreaterThanOrEqual(95)
    expect(spot(drawing.dimensions.depth)).toBeLessThanOrEqual(945)
    const numbers = drawing.near.flatMap((tier) => tier.posts.match(/-?[\d.]+ -?[\d.]+/g) ?? [])
    for (const pair of numbers) {
      const [x, y] = pair.split(' ').map(Number)
      expect(x * drawing.scale + drawing.x).toBeGreaterThanOrEqual(0)
      expect(x * drawing.scale + drawing.x).toBeLessThanOrEqual(1000)
      expect(y * drawing.scale + drawing.y).toBeGreaterThanOrEqual(-1)
      expect(y * drawing.scale + drawing.y).toBeLessThanOrEqual(761)
    }
  }
})
