'use client';

import { useState, useEffect, useRef, useCallback, memo } from 'react';

/**
 * 풀스크린 자동 작성 시퀀스 쇼케이스
 * Claude 바이브코딩처럼 "동작하고 있다"를 시각적으로 보여주는 경험
 */

interface FormField {
  label: string;
  value: string;
}

interface DocumentDef {
  id: string;
  title: string;
  subtitle: string;
  icon: 'form' | 'ai';
  fields: FormField[];
}

// 더미 데이터 - 실제로는 보여주기용
const SHOWCASE_DOCUMENTS: DocumentDef[][] = [
  // Phase 1: 통합신청서 + 외국인 직업신고서
  [
    {
      id: 'unified_application',
      title: '통합신청서',
      subtitle: 'UNIFIED APPLICATION FORM',
      icon: 'form',
      fields: [
        { label: '성명(영문)', value: 'JOHN SMITH' },
        { label: '성별', value: '남' },
        { label: '생년월일', value: '1990-05-15' },
        { label: '국적', value: '미국' },
        { label: '여권번호', value: 'M12345678' },
        { label: '여권만료일', value: '2030-12-31' },
        { label: '체류자격', value: 'E-7 (전문인력)' },
        { label: '체류기간', value: '1년' },
        { label: '초청기관명', value: '(주)테크솔루션' },
        { label: '사업자등록번호', value: '123-45-67890' },
        { label: '대표자', value: '김대표' },
        { label: '직위', value: 'Senior Developer' },
        { label: '급여', value: '60,000,000원' },
      ],
    },
    {
      id: 'occupation_report',
      title: '외국인 직업신고서',
      subtitle: 'FOREIGNER OCCUPATION REPORT',
      icon: 'form',
      fields: [
        { label: '성명(영문)', value: 'JOHN SMITH' },
        { label: '국적', value: '미국' },
        { label: '체류자격', value: 'E-7' },
        { label: '직업분류', value: '컴퓨터 시스템 설계 및 분석' },
        { label: '근무처 명칭', value: '(주)테크솔루션' },
        { label: '근무처 소재지', value: '서울특별시 강남구 테헤란로 123' },
      ],
    },
  ],
  // Phase 2: 신원보증서 + 거주숙소 확인서
  [
    {
      id: 'identity_guarantee',
      title: '신원보증서',
      subtitle: 'IDENTITY GUARANTEE LETTER',
      icon: 'form',
      fields: [
        { label: '피보증인 성명', value: 'JOHN SMITH' },
        { label: '피보증인 국적', value: '미국' },
        { label: '피보증인 생년월일', value: '1990-05-15' },
        { label: '보증인 성명', value: '김대표' },
        { label: '보증인 관계', value: '고용주' },
        { label: '보증기간', value: '2024-01-01 ~ 2025-12-31' },
        { label: '보증내용', value: '체류기간 중 신원 보증' },
      ],
    },
    {
      id: 'residence_confirmation',
      title: '거주숙소 확인서',
      subtitle: 'RESIDENCE CONFIRMATION',
      icon: 'form',
      fields: [
        { label: '외국인 성명', value: 'JOHN SMITH' },
        { label: '외국인 국적', value: '미국' },
        { label: '숙소유형', value: '원룸' },
        { label: '숙소주소', value: '서울특별시 강남구 역삼동 123-45' },
        { label: '제공자 성명', value: '박주인' },
        { label: '제공자 관계', value: '임대인' },
        { label: '제공기간', value: '2024-01-01 ~ 2025-12-31' },
      ],
    },
  ],
  // Phase 3: AI 생성 문서
  [
    {
      id: 'employment_reason',
      title: '고용 사유서',
      subtitle: 'AI 자동 생성',
      icon: 'ai',
      fields: [],
    },
    {
      id: 'job_description',
      title: '직무 기술서',
      subtitle: 'AI 자동 생성',
      icon: 'ai',
      fields: [],
    },
  ],
];

// AI 생성 텍스트 (타이핑용)
const AI_CONTENT: Record<string, string> = {
  employment_reason: `1. 고용 사유

당사 (주)테크솔루션은 AI/ML 기반 솔루션을 개발하는
IT 전문 기업으로서, 글로벌 시장 진출을 위한
핵심 인력이 필요합니다.

JOHN SMITH는 미국 UC Berkeley에서
컴퓨터공학 석사학위를 취득하고,
5년간 실리콘밸리에서 AI 엔지니어로
근무한 전문 인력입니다.

국내에서 해당 분야의 전문 인력을
확보하기 어려운 상황이며,
해당 외국인의 전문 지식과 경험은
당사의 핵심 사업 성장에 필수적입니다.`,

  job_description: `직무 기술서

1. 담당 업무
   - AI/ML 모델 설계 및 개발
   - 데이터 파이프라인 구축
   - 기술 팀 리딩 및 멘토링

2. 필요 자격 요건
   - 컴퓨터공학 관련 석사 이상
   - Python, TensorFlow 전문성
   - 5년 이상 실무 경험

3. 근무 조건
   - 근무지: 서울특별시 강남구
   - 근무시간: 주 40시간
   - 연봉: 6,000만원`,
};

// ============================================
// 타이밍 설정 (여기서 전체 속도 조절)
// ============================================
const TIMING = {
  // 필드 타이핑 속도 (글자당 ms) - 높을수록 느림
  CHAR_SPEED: 60,
  CHAR_SPEED_VARIANCE: 30,

  // 필드 간 딜레이 (ms)
  FIELD_DELAY: 400,

  // 필드 시작 전 대기 (ms)
  FIELD_START_DELAY: 800,

  // 페이즈 전환 딜레이 (ms)
  PHASE_TRANSITION: 1500,

  // AI 타이핑 속도 (글자당 ms)
  AI_CHAR_SPEED: 35,

  // AI 시작 전 대기 (ms)
  AI_START_DELAY: 2000,

  // 완료 후 대기 (ms)
  COMPLETE_DELAY: 800,
};

// 타이핑 커서 + AI 스파클 컴포넌트
function TypeCursor({ showSparkle = false }: { showSparkle?: boolean }) {
  return (
    <span className="inline-flex items-center ml-1">
      <span className="w-0.5 h-5 bg-primary rounded-full animate-pulse" />
      {showSparkle && (
        <svg
          className="h-4 w-4 text-primary ml-1 ai-sparkle"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        </svg>
      )}
    </span>
  );
}

// 필드 채우기 애니메이션 컴포넌트
const AnimatedField = memo(function AnimatedField({
  field,
  delay,
  onComplete,
}: {
  field: FormField;
  delay: number;
  onComplete?: () => void;
}) {
  const [phase, setPhase] = useState<'waiting' | 'typing' | 'done'>('waiting');
  const [displayedValue, setDisplayedValue] = useState('');
  const [glowIntensity, setGlowIntensity] = useState(0);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    let typeInterval: NodeJS.Timeout;

    const startTimer = setTimeout(() => {
      setPhase('typing');
      let index = 0;

      typeInterval = setInterval(() => {
        if (index < field.value.length) {
          setDisplayedValue(field.value.slice(0, index + 1));
          setGlowIntensity(Math.sin((index / field.value.length) * Math.PI) * 100);
          index++;
        } else {
          clearInterval(typeInterval);
          setPhase('done');
          setGlowIntensity(0);
          if (!hasCompletedRef.current) {
            hasCompletedRef.current = true;
            setTimeout(() => onComplete?.(), 200);
          }
        }
      }, TIMING.CHAR_SPEED + Math.random() * TIMING.CHAR_SPEED_VARIANCE);
    }, delay);

    return () => {
      clearTimeout(startTimer);
      clearInterval(typeInterval);
    };
  }, [field.value, delay, onComplete]);

  return (
    <div
      className={`relative flex items-center justify-between py-3.5 px-4 rounded-xl transition-all duration-500 ${
        phase === 'typing'
          ? 'bg-primary/[0.08] ring-2 ring-primary/40'
          : phase === 'done'
          ? 'bg-green-50/80'
          : 'bg-black/[0.02]'
      }`}
      style={{
        boxShadow: phase === 'typing'
          ? `0 0 ${glowIntensity / 4}px ${glowIntensity / 8}px rgba(36, 99, 235, ${glowIntensity / 350})`
          : 'none',
      }}
    >
      {/* 라벨 */}
      <span className={`text-sm font-medium transition-colors duration-300 ${
        phase === 'typing' ? 'text-primary' : phase === 'done' ? 'text-green-700' : 'text-black/50'
      }`}>
        {field.label}
      </span>

      {/* 값 영역 */}
      <div className="flex items-center min-w-[160px] justify-end">
        {phase === 'waiting' && (
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-black/10 animate-pulse" />
            <span className="h-3.5 w-20 rounded bg-black/10 animate-pulse" />
          </div>
        )}
        {phase === 'typing' && (
          <div className="flex items-center">
            <span className="text-sm font-bold text-primary tracking-wide">
              {displayedValue}
            </span>
            <TypeCursor />
          </div>
        )}
        {phase === 'done' && (
          <div className="flex items-center gap-2.5 field-complete">
            <span className="text-sm font-bold text-black/80">
              {displayedValue}
            </span>
            <div className="flex items-center justify-center h-5 w-5 rounded-full bg-green-500 check-success">
              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

// AI 타이핑 애니메이션 (메모이즈해서 재렌더링 방지)
const AiTypingContent = memo(function AiTypingContent({
  text,
  onComplete,
}: {
  text: string;
  onComplete: () => void;
}) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasCompletedRef = useRef(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let index = 0;

    intervalRef.current = setInterval(() => {
      if (index < text.length) {
        const char = text[index];

        setDisplayed(text.slice(0, index + 1));
        index++;

        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      } else {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setDone(true);
        if (!hasCompletedRef.current) {
          hasCompletedRef.current = true;
          setTimeout(onComplete, TIMING.COMPLETE_DELAY);
        }
      }
    }, TIMING.AI_CHAR_SPEED);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [text, onComplete]);

  const lines = displayed.split('\n');

  return (
    <div ref={containerRef} className="max-h-[300px] overflow-y-auto pr-2">
      <div className="font-mono text-sm leading-relaxed">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`py-0.5 px-2 -mx-2 rounded transition-all duration-300 ${
              idx === lines.length - 1 && !done
                ? 'bg-primary/5'
                : ''
            }`}
          >
            <span className="text-black/70">{line}</span>
            {idx === lines.length - 1 && !done && <TypeCursor showSparkle />}
          </div>
        ))}
      </div>
      {done && (
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-black/5">
          <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center check-success">
            <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-sm font-medium text-green-600">AI 작성 완료</span>
        </div>
      )}
    </div>
  );
});

// AI 준비 중 애니메이션
function AiPreparing() {
  const [dots, setDots] = useState('');
  const [step, setStep] = useState(0);

  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    const stepInterval = setInterval(() => {
      setStep(prev => (prev + 1) % 3);
    }, 800);

    return () => {
      clearInterval(dotsInterval);
      clearInterval(stepInterval);
    };
  }, []);

  const steps = ['데이터 분석 중', 'AI 모델 적용 중', '문서 생성 준비 중'];

  return (
    <div className="flex flex-col items-center justify-center h-[260px]">
      {/* AI 로고 애니메이션 */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-400 to-purple-500 blur-2xl opacity-40 animate-pulse" />
        <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-purple-500/30">
          <svg className="h-10 w-10 text-white ai-sparkle" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <div className="text-lg font-bold text-black/80 mb-2">
          AI가 문서를 작성합니다{dots}
        </div>
        <div className="text-sm text-black/40 mb-6">
          {steps[step]}
        </div>
      </div>

      {/* 진행 인디케이터 */}
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              idx === step ? 'bg-purple-500 scale-125' : 'bg-black/10'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// 문서 카드 컴포넌트
const DocumentCard = memo(function DocumentCard({
  doc,
  isActive,
  startDelay,
  onComplete,
  cardIndex,
}: {
  doc: DocumentDef;
  isActive: boolean;
  startDelay: number;
  onComplete: () => void;
  cardIndex: number;
}) {
  const [completedFields, setCompletedFields] = useState(0);
  const totalFields = doc.fields.length;
  const isAiDoc = doc.icon === 'ai';
  const [aiStarted, setAiStarted] = useState(false);
  const hasCalledCompleteRef = useRef(false);

  useEffect(() => {
    if (isActive && isAiDoc && !aiStarted) {
      const timer = setTimeout(() => setAiStarted(true), startDelay + TIMING.AI_START_DELAY);
      return () => clearTimeout(timer);
    }
  }, [isActive, isAiDoc, startDelay, aiStarted]);

  const handleFieldComplete = useCallback(() => {
    setCompletedFields((prev) => {
      const next = prev + 1;
      if (next >= totalFields && !hasCalledCompleteRef.current) {
        hasCalledCompleteRef.current = true;
        setTimeout(onComplete, TIMING.COMPLETE_DELAY);
      }
      return next;
    });
  }, [totalFields, onComplete]);

  const handleAiComplete = useCallback(() => {
    if (!hasCalledCompleteRef.current) {
      hasCalledCompleteRef.current = true;
      onComplete();
    }
  }, [onComplete]);

  const progress = totalFields > 0 ? (completedFields / totalFields) * 100 : 0;
  const isDone = totalFields > 0 && completedFields >= totalFields;

  return (
    <div
      className="flex-1 rounded-2xl border bg-white overflow-hidden transition-all duration-700 document-card-enter"
      style={{
        borderColor: isActive ? 'rgba(36, 99, 235, 0.3)' : 'rgba(0,0,0,0.05)',
        boxShadow: isActive
          ? '0 25px 50px -12px rgba(36, 99, 235, 0.2), 0 0 0 1px rgba(36, 99, 235, 0.1)'
          : '0 1px 3px rgba(0,0,0,0.05)',
        opacity: isActive ? 1 : 0.4,
        animationDelay: `${cardIndex * 200}ms`,
      }}
    >
      {/* 헤더 */}
      <div className="relative bg-gradient-to-b from-slate-50/80 to-white px-6 pt-5 pb-4 border-b border-black/5">
        {/* 배경 장식 */}
        {isActive && !isDone && (
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full" />
        )}

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isAiDoc ? (
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
            ) : (
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-primary flex items-center justify-center shadow-lg shadow-primary/25">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-black/85">{doc.title}</h3>
              <p className="text-sm text-black/40">{doc.subtitle}</p>
            </div>
          </div>

          {/* 상태 뱃지 */}
          {isDone && (
            <div className="flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-4 py-2 check-success">
              <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-bold text-green-600">완료</span>
            </div>
          )}
          {isActive && !isDone && !isAiDoc && (
            <div className="flex items-center gap-3 bg-primary/5 rounded-full px-4 py-2">
              <div className="relative h-5 w-5">
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
              </div>
              <span className="text-sm font-bold text-primary">
                {completedFields} / {totalFields}
              </span>
            </div>
          )}
        </div>

        {/* 프로그레스 바 (폼 문서용) */}
        {!isAiDoc && totalFields > 0 && (
          <div className="mt-4 h-2 rounded-full bg-black/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isDone
                  ? 'bg-gradient-to-r from-green-400 to-green-500'
                  : 'bg-gradient-to-r from-blue-500 to-primary progress-glow'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* 본문 */}
      <div className="p-5 max-h-[400px] overflow-y-auto">
        {isAiDoc ? (
          <div className="min-h-[260px]">
            {aiStarted && doc.id in AI_CONTENT ? (
              <AiTypingContent
                text={AI_CONTENT[doc.id]}
                onComplete={handleAiComplete}
              />
            ) : (
              <AiPreparing />
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            {doc.fields.map((field, idx) => (
              <AnimatedField
                key={field.label}
                field={field}
                delay={startDelay + TIMING.FIELD_START_DELAY + idx * TIMING.FIELD_DELAY}
                onComplete={handleFieldComplete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

interface AutoFillShowcaseProps {
  onComplete: () => void;
}

export default function AutoFillShowcase({ onComplete }: AutoFillShowcaseProps) {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [phaseCompleted, setPhaseCompleted] = useState<Record<number, number>>({});
  const [showComplete, setShowComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const hasTransitionedRef = useRef<Record<number, boolean>>({});

  const phaseLabels = [
    '통합신청서 · 외국인 직업신고서',
    '신원보증서 · 거주숙소 확인서',
    '고용사유서 · 직무기술서',
  ];

  const handleDocComplete = useCallback((phaseIdx: number) => {
    setPhaseCompleted((prev) => {
      const current = prev[phaseIdx] || 0;
      const newCompleted = { ...prev, [phaseIdx]: current + 1 };

      const docsInPhase = SHOWCASE_DOCUMENTS[phaseIdx].length;

      // 현재 페이즈의 모든 문서가 완료되면 다음으로
      if (newCompleted[phaseIdx] >= docsInPhase) {
        if (phaseIdx < SHOWCASE_DOCUMENTS.length - 1) {
          // 이미 전환 중이면 무시
          if (!hasTransitionedRef.current[phaseIdx]) {
            hasTransitionedRef.current[phaseIdx] = true;
            setIsTransitioning(true);
            setTimeout(() => {
              setCurrentPhase(phaseIdx + 1);
              setIsTransitioning(false);
            }, TIMING.PHASE_TRANSITION);
          }
        } else {
          // 모든 페이즈 완료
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
      <div className="flex-shrink-0 border-b border-black/5 bg-white/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-5">
          {/* 타이틀 */}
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
            {phaseLabels.map((label, idx) => {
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
                  {idx < phaseLabels.length - 1 && (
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
            // 완료 화면
            <div className="h-full flex flex-col items-center justify-center">
              <div className="text-center">
                {/* 성공 애니메이션 */}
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
          )}
        </div>
      </div>

      {/* 하단 진행 바 */}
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
    </div>
  );
}
