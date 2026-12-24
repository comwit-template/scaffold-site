import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 단추. 모서리가 곧고, 글자와 화살표가 양 끝에 선다. */
export const actionButton = cva(
  'inline-flex h-[58px] min-w-[196px] items-center justify-between gap-8 rounded-none px-6 text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap outline-offset-4 transition-colors [&_svg]:size-5 [&_svg]:transition-transform hover:[&_svg]:translate-x-1',
  {
    variants: {
      tone: {
        ink: 'bg-ink text-white hover:bg-[#2b3d4d]',
        line: 'border border-ink text-ink hover:bg-mist',
        white: 'bg-white text-ink hover:bg-mist',
      },
    },
    defaultVariants: { tone: 'ink' },
  },
)
