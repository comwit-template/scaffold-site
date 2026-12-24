import type { Building, ScaffoldRule } from '@/lib/site'

/**
 * 건물과 비계를 비스듬히 내려다본 그림의 좌표를 만든다. 앞면(폭)과 오른쪽 면(깊이)이 보인다.
 * 같은 재질의 선은 한 path 로 묶어서 층이 많아도 그릴 것이 늘지 않게 한다.
 */
type Point = readonly [x: number, y: number, z: number]

/** 1m 를 그림에서 몇 단위로 그리는지. */
const UNIT = 40
const YAW = (33 * Math.PI) / 180
const TILT = (17 * Math.PI) / 180
const [cosYaw, sinYaw] = [Math.cos(YAW), Math.sin(YAW)]
const [cosTilt, sinTilt] = [Math.cos(TILT), Math.sin(TILT)]

export const VIEW = { width: 1000, height: 760 }
/** 안쪽 기둥은 벽에서 25cm. */
const INNER = 0.25
/** 맨 위 발판 위로 올라오는 난간. */
const RAIL = 1.1
const BAY = 1.8

const flat = ([x, y, z]: Point): [number, number] => [
  UNIT * (x * cosYaw + y * sinYaw),
  -UNIT * (z * cosTilt + (y * cosYaw - x * sinYaw) * sinTilt),
]
const at = (point: Point) => flat(point).map((value) => value.toFixed(1)).join(' ')
const line = (...points: Point[]) => `M${points.map(at).join('L')}`
const face = (...points: Point[]) => `${line(...points)}Z`
/** 길이 0 인 선. 끝이 둥근 굵은 선으로 그리면 점이 된다. */
const dot = (point: Point) => `M${at(point)}h0`

const spread = (from: number, to: number, count: number) =>
  Array.from({ length: count + 1 }, (_, index) => from + ((to - from) * index) / count)
const bays = (length: number) => Math.min(24, Math.max(2, Math.round(length / BAY)))

export type Tier = {
  key: number
  deck: string
  edge: string
  inner: string
  stair: string
  rails: string
  posts: string
  joints: string
  shade: string
  mesh: string
}

export function drawScaffold(building: Building, { floorHeight, gap }: ScaffoldRule) {
  const { width: W, depth: D, floors } = building
  const top = floors * floorHeight
  // 한 층을 두 단으로 나눈다. 높은 건물은 한 단으로 그려 선이 뭉치지 않게 한다.
  const steps = floors > 8 ? 1 : 2
  const lift = floorHeight / steps
  const out = Math.max(gap, INNER + 0.35)
  const xs = spread(-out, W + out, bays(W + out * 2))
  const ys = spread(-out, D + out, bays(D + out * 2))

  /** 바깥줄은 벽에서 out, 안쪽 줄은 INNER 만큼 떨어진다. near 는 앞과 오른쪽, far 는 뒤와 왼쪽. */
  const rows = {
    near: {
      outer: [xs.map((x) => [x, -out] as const), ys.map((y) => [W + out, y] as const)],
      inner: [xs.map((x) => [x, -INNER] as const), ys.map((y) => [W + INNER, y] as const)],
    },
    far: {
      outer: [xs.map((x) => [x, D + out] as const), ys.map((y) => [-out, y] as const)],
      inner: [xs.map((x) => [x, D + INNER] as const), ys.map((y) => [-INNER, y] as const)],
    },
  }

  function tier(side: 'near' | 'far', level: number): Tier {
    const { outer, inner } = rows[side]
    const isTop = level === floors * steps
    const from = level * lift
    const to = isTop ? from + RAIL : from + lift
    const base = level === 0 ? 0.25 : from
    const runs = (row: (readonly [number, number])[][], z: number) =>
      row.map((line_) => line([...line_[0], z], [...line_.at(-1)!, z])).join('')
    const stands = (row: (readonly [number, number])[][]) =>
      row.flatMap((line_) => line_.map(([x, y]) => line([x, y, base], [x, y, to]))).join('')

    const deck =
      level === 0
        ? ''
        : outer
            .map((row, index) => {
              const [a, b] = [row[0], row.at(-1)!]
              const [c, d] = [inner[index].at(-1)!, inner[index][0]]
              return face([...a, from], [...b, from], [...c, from], [...d, from])
            })
            .join('')
    // 발판 이음매와, 앞쪽 바닥에 놓인 받침
    const seams =
      level === 0
        ? outer.flatMap((row) => row.map(([x, y]) => line([x - 0.22, y, 0], [x + 0.22, y, 0]))).join('')
        : ''
    const guard = level === 0 ? [] : [from + 0.5, from + 1].filter((z) => z < to - 0.05)
    const braces =
      isTop || side === 'far'
        ? ''
        : outer
            .map((row) =>
              row
                .slice(1)
                .map((point, bay) => {
                  if ((bay + 1) % 3) return ''
                  const pair = level % 2 ? [row[bay], point] : [point, row[bay]]
                  return line([...pair[0], from], [...pair[1], to])
                })
                .join(''),
            )
            .join('')
    // 앞면 두 번째 칸에 층마다 방향을 바꾸는 계단
    const stairBay = level % 2 ? [xs[1], xs[2]] : [xs[2], xs[1]]
    const middle = -(INNER + out) / 2
    const stair =
      isTop || side === 'far'
        ? ''
        : [-0.17, 0.17]
            .map((shift) => line([stairBay[0], middle + shift, base], [stairBay[1], middle + shift, to]))
            .join('') +
          spread(0.1, 0.9, 6)
            .map((t) => {
              const [x, z] = [stairBay[0] + (stairBay[1] - stairBay[0]) * t, base + (to - base) * t]
              return line([x, middle - 0.17, z], [x, middle + 0.17, z])
            })
            .join('')
    return {
      key: level,
      deck,
      edge: level === 0 ? seams : runs(outer, from + 0.07),
      inner: stands(inner) + (isTop ? '' : runs(inner, to)),
      stair,
      rails: [...guard, to].map((z) => runs(outer, z)).join('') + braces,
      posts: stands(outer),
      joints:
        side === 'far'
          ? ''
          : outer.flatMap((row) => row.map(([x, y]) => dot([x, y, isTop ? to : from + lift * 0.62]))).join(''),
      // 발판이 벽에 드리우는 그늘
      shade:
        side === 'far' || level === 0
          ? ''
          : face([0, 0, from - 0.12], [W, 0, from - 0.12], [W, 0, from - 0.55], [0.35, 0, from - 0.55]),
      mesh:
        side === 'far'
          ? ''
          : outer
              .map((row) => {
                const [a, b] = [row[0], row.at(-1)!]
                return face([...a, base], [...b, base], [...b, to], [...a, to])
              })
              .join(''),
    }
  }

  const levels = spread(0, floors * steps, floors * steps)
  const box = fit([
    [-out - 1.8, 0, 0],
    [-out, D + out, top + RAIL],
    [W + out + 2.3, D / 2, 0],
    [W + out, D + out, top + RAIL],
    [W + out + 1.9, -out - 1.9, 0],
    [W / 2, -out - 2.4, 0],
  ])
  return {
    ...box,
    near: levels.map((level) => tier('near', level)),
    far: levels.map((level) => tier('far', level)),
    house: drawHouse(W, D, floors, floorHeight),
    dimensions: drawDimensions(W, D, floors, floorHeight, out),
    ground: drawGround(W, D, top),
  }
}

/** 치수 글자가 놓일 자리. 글자는 배율과 상관없이 같은 크기라서 그림 바깥에 따로 남긴다. */
const ROOM = { left: 100, right: 62, bottom: 26 }

/** 그림이 화면에 꽉 차되 작은 건물이 지나치게 커지지 않는 배율과 자리. */
function fit(points: Point[]) {
  const spots = points.map(flat)
  const [left, right] = [Math.min(...spots.map(([x]) => x)), Math.max(...spots.map(([x]) => x))]
  const [up, down] = [Math.min(...spots.map(([, y]) => y)), Math.max(...spots.map(([, y]) => y))]
  const across = VIEW.width - ROOM.left - ROOM.right
  const scale = Math.min(across / (right - left), (VIEW.height - ROOM.bottom) / (down - up), 1.5)
  return {
    scale: Number(scale.toFixed(4)),
    x: Number((ROOM.left + across / 2 - ((left + right) / 2) * scale).toFixed(1)),
    y: Number((VIEW.height - ROOM.bottom - down * scale).toFixed(1)),
  }
}

function drawHouse(W: number, D: number, floors: number, height: number) {
  const top = floors * height
  const parapet = top + 0.45
  /** 한 면에 창을 고르게 놓는다. wall 은 면 위의 자리를 좌표로 바꾼다. */
  function openings(length: number, wall: (along: number, z: number) => Point, isFront: boolean) {
    const count = Math.max(1, Math.round(length / 2.9))
    const pitch = length / count
    const wide = Math.min(1.75, pitch * 0.62)
    const glass: string[] = []
    const glare: string[] = []
    const frames: string[] = []
    const sills: string[] = []
    const door = Math.floor(count / 2)
    for (let floor = 0; floor < floors; floor++)
      for (let index = 0; index < count; index++) {
        const shop = floor === 0 && isFront
        const half = shop ? pitch * 0.41 : wide / 2
        const middle = pitch * (index + 0.5)
        const [a, b] = [middle - half, middle + half]
        const low = floor * height + (shop ? 0.12 : height * 0.32)
        const high = floor * height + height * (shop ? 0.78 : 0.8)
        glass.push(face(wall(a, low), wall(b, low), wall(b, high), wall(a, high)))
        const slant = (b - a) * 0.34
        glare.push(face(wall(a, high), wall(a + slant * 1.5, high), wall(a + slant * 0.4, low), wall(a, low)))
        if (!shop || index === door) frames.push(line(wall(middle, low), wall(middle, high)))
        if (!shop) sills.push(line(wall(a - 0.12, low), wall(b + 0.12, low)))
      }
    return { glass: glass.join(''), glare: glare.join(''), frames: frames.join(''), sills: sills.join('') }
  }
  const courses = spread(0.3, top, Math.round(top / 0.3))
  const bands = Array.from({ length: floors - 1 }, (_, index) => (index + 1) * height)
  const front = (along: number, z: number): Point => [along, 0, z]
  const side = (along: number, z: number): Point => [W, along, z]
  // 옥상 계단실
  const [hut, tall] = [Math.min(3.4, W * 0.34), top + 2.5]
  const [x0, x1, y0, y1] = [W * 0.16, W * 0.16 + hut, D * 0.42, D * 0.42 + Math.min(3, D * 0.36)]
  return {
    hut: {
      front: face([x0, y0, top + 0.3], [x1, y0, top + 0.3], [x1, y0, tall], [x0, y0, tall]),
      side: face([x1, y0, top + 0.3], [x1, y1, top + 0.3], [x1, y1, tall], [x1, y0, tall]),
      door: face(
        [x0 + hut * 0.56, y0, top + 0.45],
        [x0 + hut * 0.84, y0, top + 0.45],
        [x0 + hut * 0.84, y0, top + 2.15],
        [x0 + hut * 0.56, y0, top + 2.15],
      ),
      roof: face([x0, y0, tall], [x1, y0, tall], [x1, y1, tall], [x0, y1, tall]),
    },
    front: face([0, 0, 0], [W, 0, 0], [W, 0, parapet], [0, 0, parapet]),
    side: face([W, 0, 0], [W, D, 0], [W, D, parapet], [W, 0, parapet]),
    roof: face([0, 0, parapet], [W, 0, parapet], [W, D, parapet], [0, D, parapet]),
    well: face([0.3, 0.3, parapet], [W - 0.3, 0.3, parapet], [W - 0.3, D - 0.3, parapet], [0.3, D - 0.3, parapet]),
    courses: courses.map((z) => line([0, 0, z], [W, 0, z], [W, D, z])).join(''),
    bands: bands.map((z) => line([0, 0, z], [W, 0, z], [W, D, z])).join(''),
    canopy: face([0, 0, height * 0.82], [W, 0, height * 0.82], [W, 0, height * 0.98], [0, 0, height * 0.98]),
    coping: line([0, 0, parapet], [W, 0, parapet], [W, D, parapet]),
    openings: { front: openings(W, front, true), side: openings(D, side, false) },
  }
}

function drawDimensions(W: number, D: number, floors: number, height: number, out: number) {
  const near = -out - 1.3
  const right = W + out + 1.3
  const left = -out - 1.3
  const tick = 0.32
  return {
    lines: [
      line([0, near, 0], [W, near, 0]),
      line([0, near - tick, 0], [0, near + tick * 2, 0]),
      line([W, near - tick, 0], [W, near + tick * 2, 0]),
      line([right, 0, 0], [right, D, 0]),
      line([right - tick * 2, 0, 0], [right + tick, 0, 0]),
      line([right - tick * 2, D, 0], [right + tick, D, 0]),
      line([left, 0, 0], [left, 0, floors * height]),
      ...Array.from({ length: floors + 1 }, (_, floor) =>
        line([left - tick, 0, floor * height], [left + tick, 0, floor * height]),
      ),
    ].join(''),
    width: flat([W / 2, near, 0]),
    depth: flat([right, D / 2, 0]),
    floors: flat([left - 0.5, 0, (floors * height) / 2]),
  }
}

function drawGround(W: number, D: number, top: number) {
  const reach = 60
  const step = 2
  const lines: string[] = []
  for (let x = -reach; x <= W + reach; x += step) lines.push(line([x, -reach, 0], [x, D + reach, 0]))
  for (let y = -reach; y <= D + reach; y += step) lines.push(line([-reach, y, 0], [W + reach, y, 0]))
  // 해가 왼쪽 앞 위에 있다. 그늘은 오른쪽 뒤로 진다.
  const [dx, dy] = [Math.min(top, 20) * 0.5, Math.min(top, 20) * 0.2]
  return {
    grid: lines.join(''),
    shadow: face([0, 0, 0], [W, 0, 0], [W + dx, dy, 0], [W + dx, D + dy, 0], [dx, D + dy, 0], [0, D, 0]),
  }
}
