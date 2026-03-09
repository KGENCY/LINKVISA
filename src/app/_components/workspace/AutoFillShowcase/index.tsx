'use client';

import { useState, useCallback, useRef } from 'react';
import { TIMING, SHOWCASE_DOCUMENTS, PHASE_LABELS } from './constants';
import DocumentCard from './DocumentCard';

interface AutoFillShowcaseProps {
  onComplete: () => void;
}

export default function AutoFillShowcase({ onComplete }: AutoFillShowcaseProps) {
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
  const completedDocs = Object.values(phaseCompleted).reduce((a, b) => a + b, 0);
  const overallProgress = (completedDocs / totalDocs) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 flex flex-col">
      {/* 상단 헤더 */}
      <Header
        completedDocs={completedDocs}
        totalDocs={totalDocs}
        overallProgress={overallProgress}
        currentPhase={currentPhase}
      />

      {/* 메인 콘텐츠 */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-6xl mx-auto h-full px-6 py-8">
          {!showComplete ? (
            <div
              className={`h-full flex gap-8 transition-all duration-700 ${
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
        </div>
      </div>

      {/* 하단 진행 바 */}
      <ProgressBar overallProgress={overallProgress} />
    </div>
  );
}

function Header({
  completedDocs,
  totalDocs,
  overallProgress,
  currentPhase,
}: {
  completedDocs: number;
  totalDocs: number;
  overallProgress: number;
  currentPhase: number;
}) {
  return (
    <div className="flex-shrink-0 border-b border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-blue-600 blur-lg opacity-30 animate-pulse" />
              <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-black/85">공문서 자동 작성 중</h1>
              <p className="text-sm text-black/40">업로드된 서류에서 추출한 데이터로 양식을 채우고 있습니다</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">{completedDocs}/{totalDocs}</div>
              <div className="text-xs text-black/40">문서 완료</div>
            </div>
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center border border-primary/10">
              <span className="text-xl font-bold text-primary">{Math.round(overallProgress)}%</span>
            </div>
          </div>
        </div>

        {/* 페이즈 인디케이터 */}
        <div className="flex items-center justify-between bg-black/[0.02] rounded-2xl p-2">
          {PHASE_LABELS.map((label, idx) => {
            const isCompleted = idx < currentPhase;
            const isCurrent = idx === currentPhase;

            return (
              <div key={idx} className="flex-1 flex items-center">
                <div
                  className={`flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-700 ${
                    isCurrent
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : isCompleted
                        ? 'bg-green-50 text-green-700 border border-green-100'
                        : 'text-black/30'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isCurrent ? (
                    <div className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin flex-shrink-0" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-black/10 flex-shrink-0" />
                  )}
                  <span className="truncate">{label}</span>
                </div>
                {idx < PHASE_LABELS.length - 1 && (
                  <div className={`w-8 h-0.5 mx-2 rounded-full transition-colors duration-700 ${
                    isCompleted ? 'bg-green-300' : 'bg-black/10'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CompletionScreen({ totalDocs, onComplete }: { totalDocs: number; onComplete: () => void }) {
  return (
    <div className="h-full flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="relative inline-flex items-center justify-center mb-10">
          <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping" style={{ animationDuration: '2s' }} />
          <div className="absolute h-32 w-32 rounded-full bg-gradient-to-br from-green-100 to-green-200" />
          <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center shadow-2xl shadow-green-500/30 check-success">
            <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-4xl font-bold text-black/85 mb-4">자동 작성 완료!</h2>
        <p className="text-xl text-black/50 mb-3">
          총 <span className="font-bold text-primary">{totalDocs}개</span>의 서류가 자동으로 작성되었습니다.
        </p>
        <p className="text-black/40 mb-12">
          추가 정보를 입력하면 실제 데이터로 공문서가 완성됩니다.
        </p>

        <button
          onClick={onComplete}
          className="group inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-primary to-blue-600 text-white text-lg rounded-2xl font-semibold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
        >
          추가 정보 입력하기
          <svg className="h-6 w-6 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ProgressBar({ overallProgress }: { overallProgress: number }) {
  return (
    <div className="flex-shrink-0 border-t border-black/5 bg-white/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-black/50">전체 진행률</span>
          <span className="text-sm font-bold text-primary">{Math.round(overallProgress)}%</span>
        </div>
        <div className="h-3 rounded-full bg-black/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-primary to-green-500 transition-all duration-1000 relative progress-glow"
            style={{ width: `${overallProgress}%` }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)',
                animation: 'shimmer 2s infinite',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
