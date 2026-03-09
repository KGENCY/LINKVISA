'use client';

import { useState, useCallback, useRef } from 'react';
import { TIMING, SHOWCASE_DOCUMENTS, PHASE_LABELS } from './constants';
import DocumentCard from './DocumentCard';

interface AutoFillShowcaseProps {
  onComplete: () => void;
  onPrev?: () => void;
}

export default function AutoFillShowcase({ onComplete, onPrev }: AutoFillShowcaseProps) {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phaseCompleted, setPhaseCompleted] = useState<Record<number, number>>({});
  const [showComplete, setShowComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const hasTransitionedRef = useRef<Record<number, boolean>>({});

  const handleDocComplete = useCallback((phaseIdx: number) => {
    setPhaseCompleted(prev => {
      const current = prev[phaseIdx] || 0;
      const newCompleted = { ...prev, [phaseIdx]: current + 1 };
      const docsInPhase = SHOWCASE_DOCUMENTS[phaseIdx].length;

      if (newCompleted[phaseIdx] >= docsInPhase) {
        if (phaseIdx < SHOWCASE_DOCUMENTS.length - 1) {
          if (!hasTransitionedRef.current[phaseIdx]) {
            hasTransitionedRef.current[phaseIdx] = true;
            setIsTransitioning(true);
            setTimeout(() => {
              setCurrentPhase(phaseIdx + 1);
              setIsTransitioning(false);
            }, TIMING.PHASE_TRANSITION);
          }
        } else {
          setTimeout(() => setShowComplete(true), TIMING.COMPLETE_DELAY);
        }
      }

      return newCompleted;
    });
  }, []);

  const totalDocs = SHOWCASE_DOCUMENTS.flat().length;

  return (
    <div>
      {/* 제목 */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-black/85">업로드된 서류에서 추출한 정보로 양식을 채우고 있습니다!</h2>
      </div>

      {/* 서류 진행 박스 */}
      <div className="flex gap-3 mb-6">
        {PHASE_LABELS.map((label, idx) => {
          const isCompleted = idx < currentPhase || (idx === currentPhase && showComplete);
          const isCurrent = idx === currentPhase && !showComplete;

          return (
            <div
              key={idx}
              className={`flex-1 flex items-center justify-center gap-2.5 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-500 ${
                isCompleted
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : isCurrent
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-black/[0.03] text-black/30 border border-black/5'
              }`}
            >
              {isCompleted && (
                <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
              {isCurrent && (
                <div className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin flex-shrink-0" />
              )}
              <span>{label}</span>
              {isCompleted && (
                <span className="ml-1 text-xs font-bold bg-primary/15 text-primary rounded-md px-2 py-0.5">완료</span>
              )}
            </div>
          );
        })}
      </div>

      {/* 문서 카드 영역 */}
      {!showComplete ? (
        <div
          className={`grid grid-cols-2 gap-4 mb-8 transition-all duration-700 ${
            isTransitioning ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'
          }`}
        >
          {SHOWCASE_DOCUMENTS[currentPhase]?.map((doc, idx) => (
            <DocumentCard
              key={`${currentPhase}-${doc.id}`}
              doc={doc}
              isActive={true}
              startDelay={idx * 500}
              onComplete={() => handleDocComplete(currentPhase)}
              cardIndex={idx}
            />
          ))}
        </div>
      ) : (
        <CompletionScreen totalDocs={totalDocs} onComplete={onComplete} />
      )}

      {/* 하단 네비게이션 */}
      <div className="mt-8 flex justify-between items-center">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="flex items-center gap-2 rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium text-black/50 hover:bg-black/[0.03] transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            서류 업로드
          </button>
        ) : (
          <div />
        )}

        {showComplete && (
          <button
            onClick={onComplete}
            className="flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
          >
            추가 정보 입력
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

function CompletionScreen({ totalDocs, onComplete }: { totalDocs: number; onComplete: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 mb-8">
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: '2s' }} />
          <div className="absolute h-24 w-24 rounded-full bg-gradient-to-br from-primary/10 to-primary/20" />
          <div className="relative h-18 w-18 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-2xl shadow-primary/30 check-success" style={{ height: '72px', width: '72px' }}>
            <svg className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-black/85 mb-3">자동 작성 완료!</h2>
        <p className="text-base text-black/50 mb-2">
          총 <span className="font-bold text-primary">{totalDocs}개</span>의 서류가 자동으로 작성되었습니다.
        </p>
        <p className="text-sm text-black/40">
          추가 정보를 입력하면 실제 데이터로 공문서가 완성됩니다.
        </p>
      </div>
    </div>
  );
}
