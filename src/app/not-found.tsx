import Link from "next/link";
import { ArrowRightIcon } from "@comwit/ui/icons";

import { cellButton } from "@/services/app/_components/cell-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-linear-to-b from-sky to-sky-soft px-[8vw] text-ink">
      <h1 className="type-title">없는 페이지예요.</h1>
      <p className="type-body">주소가 바뀌었거나 지워진 페이지일 수 있어요.</p>
      <Link href="/" className={cellButton()}>
        <span>홈으로 가기</span>
        <ArrowRightIcon />
      </Link>
    </main>
  );
}
