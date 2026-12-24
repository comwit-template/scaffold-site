import { cva } from 'class-variance-authority'
import styles from './cell-button.module.css'

/** 링크와 버튼이 함께 쓰는 단추. 도면 표제란처럼 글자 칸과 화살표 칸이 얇은 선으로 나뉜다. */
export const cellButton = cva(styles.cell, {
  variants: { tone: { blue: styles.blue, line: styles.line } },
  defaultVariants: { tone: 'blue' },
})
