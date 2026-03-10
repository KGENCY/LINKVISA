import Link from "next/link";
import HeroDemo from "./HeroDemo";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-8 pt-12 md:pt-20">
      {/* 배경 도트 패턴 */}
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Text */}
        <div className="mb-12 text-center md:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary-light/20 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-[subtlePulse_2s_ease-in-out_infinite]" />
            <span className="text-sm font-medium text-primary">행정사를 위한 업무 자동화</span>
          </div>
          <h1 className="text-[40px] font-bold leading-tight text-black md:text-[48px]">
            반복되는 비자 서류 업무,<br />
            링크비자가 처리할게요!
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-black/50 md:text-lg">
            출입국 인증대행 행정사들을 위한 단 하나의 업무도구
          </p>
        </div>

        {/* Demo */}
        <HeroDemo />

        {/* CTA */}
        <div className="mt-12 text-center md:mt-16">
          <Link
            href="/cases?newCase=1"
            className="cta-btn inline-flex items-center justify-center rounded-2xl bg-primary px-10 py-4 text-lg font-semibold text-white"
          >
            무료로 시작하기
          </Link>
          <p className="mt-3 text-sm text-black/40">회원가입 없이 바로 시작</p>
        </div>
      </div>
    </section>
  );
}
