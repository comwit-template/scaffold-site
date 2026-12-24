import type { InquiryInput } from '@/lib/site'

export type SentInquiry = InquiryInput & {
  photoCount: number
  /** 문의는 접수됐지만 올리지 못한 사진 수. */
  failedPhotos: number
}
export type InquiryState = {
  sent: SentInquiry | null
  isSending: boolean
  error: string | null
}
export type InquiryActions = {
  send(input: InquiryInput, photos: File[]): Promise<void>
  /** 접수 화면을 닫고 빈 문의로 돌아간다. */
  reset(): void
}
