import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="mb-16 text-center">
      <h1 className="text-4xl font-bold leading-tight text-black md:text-5xl">
        외국인 비자 서류, 10분 만에 끝.
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-lg text-black/50">
        서류를 업로드하면 OCR이 정보를 읽고,{"\n"}
        공문서가 자동으로 작성됩니다.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Link
          href="/cases?newCase=1"
          className="rounded-lg bg-primary px-6 py-3 text-base font-medium text-white hover:bg-primary-dark"
        >
          무료로 시작하기
        </Link>
        <button className="rounded-lg border border-black/10 px-6 py-3 text-base font-medium text-black/70 hover:bg-black/[0.02]">
          데모 보기
        </button>
      </div>
    </div>
  );
}
