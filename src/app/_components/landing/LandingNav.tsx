import Link from "next/link";

export default function LandingNav() {
  return (
    <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <span className="text-xl font-bold text-primary">LinkVisa</span>
      <div className="flex items-center gap-4">
        <Link
          href="/cases"
          className="text-sm font-medium text-black/60 hover:text-black"
        >
          로그인
        </Link>
        <Link
          href="/cases?newCase=1"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
        >
          무료로 시작하기
        </Link>
      </div>
    </header>
  );
}
