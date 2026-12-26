import Link from "next/link";
import { ArrowRightIcon } from "@comwit/ui/icons";

import { actionButton } from "@/services/app/_components/action-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-mist px-[8vw] text-ink">
      <h1 className="text-[clamp(32px,4vw,60px)] font-semibold tracking-[-0.045em]">페이지를 찾을 수 없습니다.</h1>
      <p className="type-body">입력한 주소를 확인해 주세요.</p>
      <Link href="/" className={actionButton()}>
        홈으로 가기
        <ArrowRightIcon />
      </Link>
    </main>
  );
}
