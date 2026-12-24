'use client'

import { useId, useMemo, type CSSProperties } from 'react'
import { buildingLine, type Building, type ScaffoldRule } from '@/lib/site'
import { drawScaffold, VIEW, type Tier } from './geometry'
import styles from './scaffold.module.css'

/**
 * 건물에 비계를 세운 그림. 크기를 바꾸면 다시 한 층씩 올라가고, 층만 더하면 그 층만 올라간다.
 * 움직임을 줄인 기기에서는 다 세운 그림으로 멈춰 있다.
 */
export function Scaffold({
  building,
  rule,
  labels = true,
  className,
}: {
  building: Building
  rule: ScaffoldRule
  /** 폭, 깊이, 층수를 적은 치수선. 작은 그림에서는 뺀다. */
  labels?: boolean
  className?: string
}) {
  const { width, depth, floors, cover } = building
  const { floorHeight, gap } = rule
  const drawing = useMemo(
    () => drawScaffold({ width, depth, floors, cover: false }, { floorHeight, gap }),
    [width, depth, floors, floorHeight, gap],
  )
  const id = useId()
  const { house, dimensions, ground, scale, x, y } = drawing
  const size = `${width}-${depth}`
  return (
    <svg
      viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
      preserveAspectRatio="xMidYMax meet"
      className={[styles.scaffold, className].filter(Boolean).join(' ')}
      role="img"
      aria-label={`${buildingLine(building)} 건물에 세운 비계`}
    >
      <g
        className={styles.camera}
        style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, '--scale': scale } as CSSProperties}
      >
        {labels ? (
          <>
            <radialGradient id={`${id}fade`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0.25" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id={`${id}ground`} maskUnits="userSpaceOnUse" x={-1900} y={-1000} width={4600} height={1800}>
              <ellipse cx={400} cy={-100} rx={2100} ry={820} fill={`url(#${id}fade)`} />
            </mask>
            <path d={ground.grid} className={styles.grid} mask={`url(#${id}ground)`} />
          </>
        ) : null}
        <path d={ground.shadow} className={styles.shadow} />
        <g key={`far-${size}`} className={styles.far}>
          {drawing.far.map((tier) => (
            <Lift key={tier.key} tier={tier} />
          ))}
        </g>
        <path d={house.front} className={styles.front} />
        <path d={house.side} className={styles.side} />
        <path d={house.courses} className={styles.courses} />
        <path d={house.canopy} className={styles.canopy} />
        <path d={house.bands} className={styles.bands} />
        <path d={house.roof} className={styles.roof} />
        <path d={house.well} className={styles.well} />
        <path d={house.hut.side} className={styles.side} />
        <path d={house.hut.front} className={styles.front} />
        <path d={house.hut.door} className={styles.door} />
        <path d={house.hut.roof} className={styles.roof} />
        <path d={house.coping} className={styles.coping} />
        {(['front', 'side'] as const).map((wall) => (
          <g key={wall} className={styles.windows} data-wall={wall}>
            <path d={house.openings[wall].glass} className={styles.glass} />
            <path d={house.openings[wall].glare} className={styles.glare} />
            <path d={house.openings[wall].frames} className={styles.frames} />
            <path d={house.openings[wall].sills} className={styles.sills} />
          </g>
        ))}
        <g key={`near-${size}`}>
          {drawing.near.map((tier) => (
            <Lift key={tier.key} tier={tier} />
          ))}
        </g>
        {cover ? (
          <g key={`cover-${size}`}>
            {drawing.near.map((tier) => (
              <path
                key={tier.key}
                d={tier.mesh}
                className={styles.mesh}
                style={{ '--order': drawing.near.length - tier.key } as CSSProperties}
              />
            ))}
          </g>
        ) : null}
        {labels ? (
          <g className={styles.dimensions}>
            <path d={dimensions.lines} />
            {/* 선에서 떨어진 거리도 글자 크기를 따라야 작은 배율에서 선과 겹치지 않는다. */}
            <text x={dimensions.width[0]} y={dimensions.width[1]} dx="-0.3em" dy="0.8em" textAnchor="middle">
              {width}m
            </text>
            <text x={dimensions.depth[0]} y={dimensions.depth[1]} dx="0.35em" dy="0.6em">
              {depth}m
            </text>
            <text x={dimensions.floors[0]} y={dimensions.floors[1]} textAnchor="end">
              {floors}층
            </text>
          </g>
        ) : null}
      </g>
    </svg>
  )
}

/** 비계 한 단. 발판, 안쪽 기둥, 바깥 난간, 바깥 기둥 순서로 겹친다. */
function Lift({ tier }: { tier: Tier }) {
  return (
    <g className={styles.lift} style={{ '--order': tier.key } as CSSProperties}>
      <path d={tier.shade} className={styles.shade} />
      <path d={tier.deck} className={styles.deck} />
      <path d={tier.inner} className={styles.inner} />
      <path d={tier.stair} className={styles.stair} />
      <path d={tier.edge} className={styles.edge} />
      {([tier.rails, tier.posts] as const).map((d, index) => (
        <g key={index} className={styles.pipe} data-post={index === 1}>
          <path d={d} />
          <path d={d} />
          <path d={d} />
        </g>
      ))}
      <path d={tier.joints} className={styles.joints} />
    </g>
  )
}
