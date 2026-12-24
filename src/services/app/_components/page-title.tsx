'use client'

/** 안쪽 페이지의 제목. 하늘 아래, 발판 위에 선다. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-linear-to-b from-sky to-sky-soft px-(--gutter) pt-[max(56px,7vw)] text-ink">
      <h1 className="type-hero pb-[0.32em]">{children}</h1>
      <Plank className="-mx-(--gutter)" />
    </div>
  )
}

/** 구역을 나누는 강철 발판. */
export function Plank({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`plank ${className ?? ''}`} />
}
