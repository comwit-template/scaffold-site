'use client'

/** 입력칸이 아닌 단추 묶음에 붙이는 이름과 오류. */
export function FieldGroup({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: string
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div id={`field-${name}`} role="group" aria-labelledby={`label-${name}`}>
      <p id={`label-${name}`} className="text-[18px] font-semibold">
        {label}
      </p>
      {hint ? <p className="mt-1 text-[16px] text-quiet">{hint}</p> : null}
      <div className="mt-3">{children}</div>
      {error ? (
        <p role="alert" className="mt-2 text-[16px] font-semibold text-destructive-strong">
          {error}
        </p>
      ) : null}
    </div>
  )
}
