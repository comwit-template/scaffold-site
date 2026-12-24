import Link from "next/link";
import { ArrowRightIcon } from "@comwit/ui/icons";

import { actionButton } from "@/services/app/_components/action-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-mist px-[8vw] text-ink">
      <h1 className="text-[clamp(32px,4vw,60px)] font-semibold tracking-[-0.045em]">없는 페이지예요.</h1>
      <p className="type-body">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Link href="/" className={actionButton()}>
        홈으로 가기
        <ArrowRightIcon />
      </Link>
    </main>
  );
}
