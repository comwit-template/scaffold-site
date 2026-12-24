'use client'

/** 큰 영어 제목과 그 뜻을 적은 한국어 한 줄. */
export function SectionTitle({
  title,
  children,
  as: Heading = 'h2',
  className,
}: {
  title: string
  children: React.ReactNode
  as?: 'h1' | 'h2'
  className?: string
}) {
  return (
    <div className={className}>
      <Heading className={Heading === 'h1' ? 'type-hero' : 'type-title'}>{title}</Heading>
      <p className="mt-[1.1em] text-[clamp(17px,1.3vw,21px)] font-medium text-quiet">{children}</p>
    </div>
  )
}

/** 안쪽 페이지의 제목. */
export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <SectionTitle
      as="h1"
      title={title}
      className="px-(--gutter) pt-[max(48px,7.5vw)] pb-[max(36px,4.4vw)]"
    >
      {children}
    </SectionTitle>
  )
}
