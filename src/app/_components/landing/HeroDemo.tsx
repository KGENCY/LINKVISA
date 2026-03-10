'use client';

import { useState, useEffect, useCallback } from 'react';

const FIELDS = [
  { label: '이름', value: '홍길동' },
  { label: '국적', value: '중국' },
  { label: '여권번호', value: 'M12345678' },
  { label: '체류자격', value: 'E-7' },
  { label: '근무처', value: '(주)한국기술' },
];

type Phase = 'idle' | 'dragging' | 'processing' | 'filling' | 'done';

export default function HeroDemo() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [filledCount, setFilledCount] = useState(0);
  const [typingText, setTypingText] = useState('');
  const [currentFieldIndex, setCurrentFieldIndex] = useState(-1);

  const resetDemo = useCallback(() => {
    setPhase('idle');
    setFilledCount(0);
    setTypingText('');
    setCurrentFieldIndex(-1);
  }, []);

  // Main animation loop
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (phase === 'idle') {
      timeout = setTimeout(() => setPhase('dragging'), 800);
    } else if (phase === 'dragging') {
      timeout = setTimeout(() => setPhase('processing'), 600);
    } else if (phase === 'processing') {
      timeout = setTimeout(() => {
        setPhase('filling');
        setCurrentFieldIndex(0);
        setTypingText('');
      }, 1200);
    } else if (phase === 'done') {
      timeout = setTimeout(resetDemo, 3500);
    }

    return () => clearTimeout(timeout);
  }, [phase, resetDemo]);

  // Typing animation for each field
  useEffect(() => {
    if (phase !== 'filling' || currentFieldIndex < 0 || currentFieldIndex >= FIELDS.length) return;

    const field = FIELDS[currentFieldIndex];
    const targetText = field.value;

    if (typingText.length < targetText.length) {
      const timeout = setTimeout(() => {
        setTypingText(targetText.slice(0, typingText.length + 1));
      }, 60);
      return () => clearTimeout(timeout);
    } else {
      // Field complete, move to next
      const timeout = setTimeout(() => {
        setFilledCount(currentFieldIndex + 1);
        if (currentFieldIndex + 1 < FIELDS.length) {
          setCurrentFieldIndex(currentFieldIndex + 1);
          setTypingText('');
        } else {
          setPhase('done');
        }
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [phase, currentFieldIndex, typingText]);

  return (
    <div className="mx-auto w-full max-w-4xl rounded-3xl border border-black/[0.06] bg-white p-4 shadow-[0_2px_32px_rgba(0,0,0,0.04)] md:p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {/* Left: Upload Zone */}
        <div className="flex flex-col items-center justify-center">
          <div
            className={`relative flex h-64 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all duration-500 md:h-72 ${
              phase === 'processing'
                ? 'border-primary bg-primary-light/30'
                : phase === 'dragging'
                  ? 'border-primary bg-primary-light/20'
                  : 'border-black/10 bg-black/[0.01]'
            }`}
          >
            {/* Passport card */}
            <div
              className={`absolute transition-all duration-500 ease-out ${
                phase === 'idle'
                  ? 'left-1/2 top-[-20px] -translate-x-1/2 opacity-100'
                  : phase === 'dragging'
                    ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-90 opacity-90'
                    : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0'
              }`}
            >
              <div className="w-48 rounded-xl border border-black/10 bg-white p-4 shadow-lg">
                <div className="mb-2 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="text-[11px] font-semibold text-black/50">PASSPORT</span>
                </div>
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-10 w-8 rounded bg-primary-light/60" />
                  <div className="space-y-1.5">
                    <div className="h-2 w-20 rounded-full bg-black/10" />
                    <div className="h-2 w-14 rounded-full bg-black/10" />
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-black/5" />
              </div>
            </div>

            {/* Processing state */}
            {phase === 'processing' && (
              <div className="flex flex-col items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full bg-primary-light">
                  <div className="absolute inset-0 animate-[shimmer_1.2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                </div>
                <span className="text-base font-medium text-primary">처리 중...</span>
              </div>
            )}

            {/* Idle state text */}
            {(phase === 'idle' || phase === 'dragging') && (
              <div className={`mt-16 text-center transition-opacity duration-300 ${phase === 'dragging' ? 'opacity-0' : 'opacity-100'}`}>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-black/[0.04]">
                  <svg className="h-6 w-6 text-black/30" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                </div>
                <p className="text-sm text-black/40">여권·서류를 올려주세요</p>
              </div>
            )}

            {/* Done state on upload side */}
            {(phase === 'filling' || phase === 'done') && (
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
                  <svg className="h-7 w-7 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-green-600">업로드 완료</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Form Output */}
        <div className="flex flex-col">
          <div
            className={`rounded-2xl border bg-white p-6 transition-all duration-500 md:p-8 ${
              phase === 'filling' || phase === 'done'
                ? 'border-primary/15 opacity-100 shadow-[0_4px_20px_rgba(36,99,235,0.05)]'
                : 'border-black/[0.06] opacity-40'
            }`}
          >
            {/* Document header */}
            <div className="mb-6 text-center">
              <div className="text-xs text-black/30">법무부</div>
              <div className="mt-1 text-base font-bold text-black/80">통합신청서</div>
            </div>

            {/* Fields */}
            <div className="space-y-3">
              {FIELDS.map((field, idx) => {
                const isFilled = idx < filledCount;
                const isTyping = phase === 'filling' && idx === currentFieldIndex;
                const isVisible = phase === 'filling' || phase === 'done';

                return (
                  <div
                    key={field.label}
                    className={`flex items-center gap-3 transition-all duration-300 ${
                      isVisible ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={isVisible ? { animation: `fadeInUp 0.3s ease-out ${idx * 0.08}s both` } : undefined}
                  >
                    <span className="w-16 shrink-0 text-xs font-medium text-black/40">
                      {field.label}
                    </span>
                    <div
                      className={`flex flex-1 items-center rounded-lg border px-3 py-2 text-sm transition-all duration-300 ${
                        isFilled
                          ? 'border-green-200 bg-green-50/50'
                          : isTyping
                            ? 'border-primary/30 bg-primary-light/20'
                            : 'border-black/5 bg-black/[0.02]'
                      }`}
                    >
                      <span className={`font-medium ${isFilled ? 'text-black/80' : 'text-primary-dark'}`}>
                        {isFilled ? field.value : isTyping ? typingText : ''}
                      </span>
                      {isTyping && <span className="typing-cursor" />}
                    </div>
                    {isFilled && (
                      <div className="field-complete flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500">
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Print button */}
            <div className={`mt-6 transition-all duration-500 ${phase === 'done' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18.75 7.034V3.375" />
                </svg>
                인쇄하기
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
