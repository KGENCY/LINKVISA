'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { CaseDocument, DocumentTypeDef } from '@/types/case';

/**
 * AI 문서 생성 과정을 타이핑 애니메이션으로 보여주는 컴포넌트
 * 가변 속도 타이핑 + 줄 완성 하이라이트 + 스파클 커서
 */

function TypewriterText({ text, baseSpeed = 12 }: { text: string; baseSpeed?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const [lastCompletedLine, setLastCompletedLine] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef(0);

  const getSpeed = useCallback((char: string, pos: number, fullText: string) => {
    // Start of line: slower (thinking effect)
    if (pos > 0 && fullText[pos - 1] === '\n') return baseSpeed * 4;
    // Spaces: faster
    if (char === ' ') return baseSpeed * 0.5;
    // Punctuation: pause
    if ('.。,，:：'.includes(char)) return baseSpeed * 3;
    // Normal
    return baseSpeed;
  }, [baseSpeed]);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayed('');
    setDone(false);
    setLastCompletedLine(-1);
    lastTimeRef.current = 0;

    const animate = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;
      const i = indexRef.current;

      if (i >= text.length) {
        setDone(true);
        return;
      }

      const speed = getSpeed(text[i], i, text);
      if (elapsed >= speed) {
        indexRef.current = i + 1;
        lastTimeRef.current = timestamp;
        const newText = text.slice(0, i + 1);
        setDisplayed(newText);

        // Track completed lines
        if (text[i] === '\n') {
          const lineCount = newText.split('\n').length - 1;
          setLastCompletedLine(lineCount);
          setTimeout(() => setLastCompletedLine(-1), 600);
        }

        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [text, getSpeed]);

  const lines = displayed.split('\n');

  return (
    <div ref={containerRef} className="max-h-[400px] overflow-y-auto">
      <pre className="whitespace-pre-wrap text-sm leading-relaxed text-black/80 font-sans">
        {lines.map((line, idx) => (
          <span
            key={idx}
            className={`transition-colors duration-500 ${
              idx === lastCompletedLine ? 'bg-primary/8' : ''
            }`}
          >
            {line}
            {idx < lines.length - 1 ? '\n' : ''}
          </span>
        ))}
        {!done && (
          <span className="inline-flex items-center ml-0.5 align-text-bottom">
            <svg className="h-4 w-4 text-primary animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </span>
        )}
      </pre>
    </div>
  );
}

function SkeletonLines() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Title skeleton */}
      <div className="flex justify-center">
        <div className="h-5 w-32 rounded bg-black/8" />
      </div>
      <div className="h-px bg-black/5" />

      {/* Section headers */}
      {[1, 2, 3, 4].map((section) => (
        <div key={section} className="space-y-2.5">
          <div className="h-4 w-40 rounded bg-black/6" />
          <div className="ml-4 space-y-2">
            <div className="h-3.5 w-full rounded bg-black/4" />
            <div className="h-3.5 w-4/5 rounded bg-black/4" />
            <div className="h-3.5 w-3/5 rounded bg-black/4" />
          </div>
        </div>
      ))}

      {/* AI thinking indicator */}
      <div className="flex items-center justify-center gap-3 pt-4">
        <div className="relative flex h-10 w-10 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
        <div>
          <div className="text-sm font-medium text-primary">AI가 문서를 작성하고 있습니다</div>
          <div className="text-xs text-black/30">OCR 데이터를 기반으로 공문서를 생성 중...</div>
        </div>
      </div>
    </div>
  );
}

export default function AiGenerationPreview({
  docType,
  caseDoc,
  isGenerating,
}: {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
  isGenerating: boolean;
}) {
  const hasContent = !!caseDoc.aiContent;
  const [showTypewriter, setShowTypewriter] = useState(false);
  const prevContentRef = useRef<string | undefined>(undefined);

  // Detect when content first appears → trigger typewriter
  useEffect(() => {
    if (caseDoc.aiContent && !prevContentRef.current) {
      setShowTypewriter(true);
    }
    prevContentRef.current = caseDoc.aiContent;
  }, [caseDoc.aiContent]);

  return (
    <div className="rounded-xl border border-black/8 bg-white shadow-sm overflow-hidden">
      {/* Document header */}
      <div className="bg-gradient-to-b from-[#f8f6f0] to-white px-6 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-black/30 mb-0.5">AI 자동 생성 문서</div>
            <h3 className="text-base font-bold text-black/80">{docType.label}</h3>
          </div>
          {isGenerating && (
            <div className="flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1.5">
              <div className="relative h-4 w-4">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
              </div>
              <span className="text-xs font-medium text-primary">생성 중</span>
            </div>
          )}
          {hasContent && !isGenerating && (
            <div className="flex items-center gap-1.5 rounded-full bg-green-50 border border-green-100 px-3 py-1.5">
              <svg className="h-3.5 w-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-xs font-semibold text-green-600">작성 완료</span>
            </div>
          )}
        </div>
      </div>

      {/* Paper-like content area */}
      <div
        className="relative px-8 py-6"
        style={{
          background: 'repeating-linear-gradient(transparent, transparent 27px, rgba(0,0,0,0.03) 27px, rgba(0,0,0,0.03) 28px)',
          minHeight: '200px',
        }}
      >
        {/* Generating skeleton */}
        {isGenerating && !hasContent && <SkeletonLines />}

        {/* Typewriter content */}
        {hasContent && showTypewriter && caseDoc.aiContent && (
          <TypewriterText
            text={caseDoc.aiContent}
            baseSpeed={12}
          />
        )}

        {/* Static content (after typewriter is done or on revisit) */}
        {hasContent && !showTypewriter && (
          <pre className="whitespace-pre-wrap text-sm leading-relaxed text-black/80 font-sans">
            {caseDoc.aiContent}
          </pre>
        )}

        {/* Waiting state */}
        {!hasContent && !isGenerating && (
          <div className="flex flex-col items-center justify-center py-10 text-black/20">
            <svg className="h-10 w-10 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            <span className="text-sm">AI 생성 대기 중</span>
          </div>
        )}
      </div>
    </div>
  );
}
