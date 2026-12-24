/** 두 층으로 올라간 비계. 기둥 둘, 발판 셋, 가새 하나. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 40"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7 2.500V37M29 2.500V37" strokeWidth="4.4" />
      <path d="M2.500 10H33.500M2.500 23.500H33.500" strokeWidth="5" />
      <path d="M8 35 28 25.500" strokeWidth="3.2" />
      <path d="M3 37.500H11M25 37.500H33" strokeWidth="4.4" />
    </svg>
  )
}
