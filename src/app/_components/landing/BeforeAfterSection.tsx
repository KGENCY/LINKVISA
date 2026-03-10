'use client';

import { useEffect, useRef, useState } from 'react';

const comparisons = [
  { before: '수기로 20장 작성', after: '파일 올리면 자동 완성' },
  { before: '오타·누락 걱정', after: '정확하게 한 번에' },
  { before: '서류 하나에 30분', after: '전체 서류 10분' },
];

export default function BeforeAfterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black/[0.02] py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-16 text-center text-3xl font-bold text-black md:text-4xl">
          기존 방식 vs 링크비자
        </h2>

        <div
          className={`grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Before */}
          <div className="rounded-2xl border border-black/5 bg-black/[0.02] p-8">
            <div className="mb-6 text-center">
              <span className="inline-block rounded-full bg-black/5 px-4 py-1.5 text-sm font-semibold text-black/40">
                기존 방식
              </span>
            </div>
            <div className="space-y-4">
              {comparisons.map((item) => (
                <div
                  key={item.before}
                  className="flex items-center gap-3 rounded-xl bg-white/60 px-5 py-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs text-red-400">
                    ✕
                  </span>
                  <span className="text-base text-black/40">{item.before}</span>
                </div>
              ))}
            </div>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-primary/10 bg-white p-8 shadow-sm">
            <div className="mb-6 text-center">
              <span className="inline-block rounded-full bg-primary-light/40 px-4 py-1.5 text-sm font-semibold text-primary">
                링크비자
              </span>
            </div>
            <div className="space-y-4">
              {comparisons.map((item) => (
                <div
                  key={item.after}
                  className="flex items-center gap-3 rounded-xl bg-primary-light/10 px-5 py-4"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs text-green-500">
                    ✓
                  </span>
                  <span className="text-base font-medium text-black/80">{item.after}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
