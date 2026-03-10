import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-black/[0.02] py-24 md:py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="mb-8 text-3xl font-bold leading-snug text-black md:text-4xl">
          서류 걱정 없는 첫 케이스,<br />
          지금 시작하세요
        </h2>
        <Link
          href="/cases?newCase=1"
          className="inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-4 text-lg font-semibold text-white hover:bg-primary-dark transition-colors"
        >
          무료로 시작하기
        </Link>
        <p className="mt-4 text-sm text-black/40">
          설치 없음 · 회원가입 없음 · 바로 시작
        </p>
      </div>
    </section>
  );
}
