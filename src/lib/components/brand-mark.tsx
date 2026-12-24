/** 기둥 둘과 가로대 둘로 세운 H. 관리자, 탭 아이콘이 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 1h6v30H4zM22 1h6v30h-6zM10 9h12v4H10zM10 19h12v4H10z" />
    </svg>
  )
}
