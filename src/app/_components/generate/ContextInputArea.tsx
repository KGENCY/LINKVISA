'use client';

interface ContextInputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  docLabel: string;
}

export default function ContextInputArea({ value, onChange, onGenerate, isGenerating, docLabel }: ContextInputAreaProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-black/70">
          맥락 / 키워드 입력
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`${docLabel}에 포함할 내용이나 키워드를 입력하세요.\n예: 해당 외국인의 전문성, 채용 사유, 업무 내용 등`}
          className="w-full rounded-lg border border-black/10 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 min-h-[120px] resize-y"
        />
      </div>
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-50 transition-colors"
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            AI 문서 생성 중...
          </span>
        ) : (
          `${docLabel} 생성하기`
        )}
      </button>
    </div>
  );
}
