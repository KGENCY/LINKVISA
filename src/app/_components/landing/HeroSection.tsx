import Link from "next/link";
import HeroDemo from "./HeroDemo";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-8 pt-12 md:pt-20">
      {/* Text - compact (20%) */}
      <div className="mb-12 text-center md:mb-16">
        <h1 className="text-[40px] font-bold leading-tight text-black md:text-[48px]">
          반복되는 비자 서류 업무,<br />
          링크비자가 처리할게요!
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-black/50 md:text-lg">
          출입국 인증대행 행정사들을 위한 단 하나의 업무도구
        </p>
      </div>

      {/* Demo - large (80%) */}
      <HeroDemo />

      {/* CTA */}
      <div className="mt-12 text-center md:mt-16">
        <Link
          href="/cases?newCase=1"
          className="inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-4 text-lg font-semibold text-white hover:bg-primary-dark transition-colors"
        >
          무료로 시작하기
        </Link>
        <p className="mt-3 text-sm text-black/40">회원가입 없이 바로 시작</p>
      </div>
    </section>
  );
}
