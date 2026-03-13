import Link from "next/link";
import HeroDemo from "./HeroDemo";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ height: 'calc(100vh - 64px)' }}>
      {/* 배경 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary-light/15 via-white to-blue-50/30" />
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-primary/[0.04]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary/[0.03]" />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[55%_45%] md:gap-0">
          {/* Left: 애니메이션 */}
          <div className="relative order-2 md:order-1">
            <HeroDemo />
          </div>

          {/* Right: 텍스트 */}
          <div className="order-1 text-center md:order-2 md:pl-[100px] md:text-left">
            <div className="min-w-[420px] max-w-[480px]">
              <h1 className="text-[32px] font-bold leading-[1.25] tracking-[-0.02em] text-black md:text-[44px]">
                <span className="whitespace-nowrap">반복되는 비자 서류 업무,</span><br />
                <span className="text-primary">링크비자</span>가 자동으로 처리합니다
              </h1>

              <p className="mt-6 text-[18px] leading-[1.6] text-[#6B7280]">
                출입국 인·허가 업무를 처리하는 행정사를 위한<br />
                비자 서류 자동화 플랫폼
              </p>

              <p className="mt-[18px] text-[16px] leading-[1.7] text-[#6B7280]">
                <span className="whitespace-nowrap">서류 수집부터 신청서 작성까지 반복되는 업무를 자동화하고</span><br />
                행정사님들은 검수만 해주세요!
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:justify-center">
                <Link
                  href="/cases/new"
                  className="cta-btn inline-flex items-center justify-center rounded-xl bg-primary px-[40px] py-[18px] text-[18px] font-semibold text-white shadow-lg shadow-primary/20"
                >
                  무료로 시작하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
