'use client'

import { areaLabel, meters, siteCopy } from '@/lib/site'
import { SectionTitle, useBuild, useContent } from '@/services/app/_components'
import styles from './blueprint.module.css'

/** 위에서 고른 건물을 그대로 도면으로 보여 주고, 면적을 어떻게 어림했는지 밝힌다. */
export function Blueprint() {
  const { scaffold } = useContent()
  const { building, around, margin, height, area } = useBuild()
  const { width, depth, floors } = building
  const { gap, floorHeight } = scaffold
  return (
    <section className={styles.blueprint}>
      <SectionTitle title={siteCopy.titles.method} className={styles.title}>
        {siteCopy.build.method}
      </SectionTitle>
      <div className={styles.formula}>
        <p>
          <span>건물 둘레</span>
          ({meters(around)}m
        </p>
        <i>+</i>
        <p>
          <span>여유 폭 {meters(gap)}m × 8</span>
          {meters(margin)}m)
        </p>
        <i>×</i>
        <p>
          <span>
            층 높이 {meters(floorHeight)}m × {floors}층
          </span>
          {meters(height)}m
        </p>
        <i>=</i>
        <p>
          <span>{siteCopy.build.area}</span>
          <strong>{areaLabel(area)}</strong>
        </p>
      </div>
      <div className={styles.drawings}>
        <Plan width={width} depth={depth} gap={gap} />
        <Elevation width={width} floors={floors} floorHeight={floorHeight} gap={gap} />
      </div>
    </section>
  )
}

const BOX = { width: 560, height: 380 }
const PAD = 74
const spread = (from: number, to: number, count: number) =>
  Array.from({ length: count + 1 }, (_, index) => from + ((to - from) * index) / count)
const round = (value: number) => Number(value.toFixed(1))

/** 가운데에 맞춘 배율과 왼쪽 위 자리. */
function place(across: number, down: number) {
  const scale = Math.min((BOX.width - PAD * 2) / across, (BOX.height - PAD * 2) / down)
  return {
    scale,
    left: (BOX.width - across * scale) / 2,
    top: (BOX.height - down * scale) / 2,
  }
}

function Plan({ width, depth, gap }: { width: number; depth: number; gap: number }) {
  // 여유 폭은 도면에서도 알아볼 수 있게 조금 넓혀 그린다.
  const margin = Math.max(gap, Math.max(width, depth) * 0.06)
  const { scale, left, top } = place(width + margin * 2, depth + margin * 2)
  const m = margin * scale
  const [w, d] = [width * scale, depth * scale]
  const [right, bottom] = [left + w + m * 2, top + d + m * 2]
  const across = spread(left, right, Math.max(3, Math.round(width / 2)))
  const down = spread(top, bottom, Math.max(3, Math.round(depth / 2)))
  return (
    <figure>
      <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} role="img" aria-label="위에서 본 건물과 비계">
        <rect x={left} y={top} width={right - left} height={bottom - top} strokeDasharray="7 5" />
        <rect className={styles.house} x={left + m} y={top + m} width={w} height={d} />
        <path d={`M${left + m} ${top + m}l${w} ${d}M${left + m + w} ${top + m}l${-w} ${d}`} opacity="0.35" />
        {across.flatMap((x) => [top, bottom].map((y) => <circle key={`${x}-${y}`} cx={round(x)} cy={round(y)} r="3.6" />))}
        {down.slice(1, -1).flatMap((y) => [left, right].map((x) => <circle key={`${x}-${y}`} cx={round(x)} cy={round(y)} r="3.6" />))}
        <Ruler from={[left + m, bottom + 26]} to={[left + m + w, bottom + 26]} text={`${width}m`} />
        <Ruler from={[right + 26, top + m]} to={[right + 26, top + m + d]} text={`${depth}m`} />
        <Ruler from={[left, top - 22]} to={[left + m, top - 22]} text={`${meters(gap)}m`} />
      </svg>
      <figcaption>평면도</figcaption>
    </figure>
  )
}

function Elevation({
  width,
  floors,
  floorHeight,
  gap,
}: {
  width: number
  floors: number
  floorHeight: number
  gap: number
}) {
  const margin = Math.max(gap, width * 0.06)
  const height = floors * floorHeight
  const { scale, left, top } = place(width + margin * 2, height + 1)
  const m = margin * scale
  const [right, bottom] = [left + (width + margin * 2) * scale, top + (height + 1) * scale]
  const levels = spread(bottom, bottom - height * scale, floors)
  const posts = spread(left, right, Math.max(3, Math.round(width / 2)))
  return (
    <figure>
      <svg viewBox={`0 0 ${BOX.width} ${BOX.height}`} role="img" aria-label="앞에서 본 건물과 비계">
        <rect className={styles.house} x={left + m} y={levels.at(-1)} width={width * scale} height={height * scale} />
        <path d={posts.map((x) => `M${round(x)} ${round(bottom)}V${round(top)}`).join('')} />
        <path d={[...levels.slice(1), top + 2].map((y) => `M${round(left)} ${round(y)}H${round(right)}`).join('')} strokeWidth="2" />
        <path d={`M${left - 40} ${round(bottom)}H${right + 60}`} strokeWidth="2" />
        <Ruler from={[right + 26, bottom]} to={[right + 26, levels.at(-1)!]} text={`${meters(height)}m`} />
      </svg>
      <figcaption>정면도</figcaption>
    </figure>
  )
}

function Ruler({
  from,
  to,
  text,
}: {
  from: [number, number]
  to: [number, number]
  text: string
}) {
  const isDown = from[0] === to[0]
  const tick = isDown ? 'm-7 0h14' : 'm0-7v14'
  const [x, y] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const above = !isDown && y < BOX.height / 2
  return (
    <g>
      <path d={`M${from.map(round)}L${to.map(round)}M${from.map(round)}${tick}M${to.map(round)}${tick}`} />
      <text
        x={round(isDown ? x + 12 : x)}
        y={round(isDown ? y : y + (above ? -20 : 24))}
        textAnchor={isDown ? 'start' : 'middle'}
      >
        {text}
      </text>
    </g>
  )
}
