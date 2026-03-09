'use client';

export type WizardStep = 'upload' | 'manual-input' | 'review' | 'output';

const steps: { key: WizardStep; label: string; desc: string }[] = [
  { key: 'upload', label: '서류 업로드', desc: '사업체·외국인 서류' },
  { key: 'review', label: '자동 작성 확인', desc: 'OCR + AI 생성' },
  { key: 'manual-input', label: '추가 정보 입력', desc: '직접 입력 항목' },
  { key: 'output', label: '공문서 완성', desc: '다운로드' },
];

interface StepIndicatorProps {
  currentStep: WizardStep;
  onStepClick?: (step: WizardStep) => void;
}

export default function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.key === currentStep);

  return (
    <div className="mb-8 flex items-center justify-center">
      {steps.map((step, i) => {
        const isActive = i === currentIndex;
        const isDone = i < currentIndex;
        const isClickable = isDone && onStepClick;

        return (
          <div key={step.key} className="flex items-center">
            <button
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick(step.key)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                isActive
                  ? 'bg-primary/10 ring-2 ring-primary/30'
                  : isDone
                    ? 'bg-primary/5 cursor-pointer hover:bg-primary/10'
                    : 'bg-black/2'
              }`}
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : isDone
                      ? 'bg-primary text-white'
                      : 'bg-black/10 text-black/30'
                }`}
              >
                {isDone ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <div className="text-left">
                <div
                  className={`text-sm font-semibold ${
                    isActive ? 'text-primary' : isDone ? 'text-primary-dark' : 'text-black/30'
                  }`}
                >
                  {step.label}
                </div>
                <div className={`text-xs ${isActive || isDone ? 'text-black/40' : 'text-black/20'}`}>
                  {step.desc}
                </div>
              </div>
            </button>
            {i < steps.length - 1 && (
              <div className={`mx-2 h-px w-12 ${i < currentIndex ? 'bg-primary' : 'bg-black/10'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
