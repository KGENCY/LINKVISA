'use client';

interface AiDocumentPreviewProps {
  content: string;
  onChange: (content: string) => void;
  docLabel: string;
}

export default function AiDocumentPreview({ content, onChange, docLabel }: AiDocumentPreviewProps) {
  if (!content) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-black/30">
        왼쪽에서 맥락을 입력하고 문서를 생성하세요
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">{docLabel} 미리보기</h3>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
          생성 완료
        </span>
      </div>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-sm leading-relaxed outline-none focus:border-primary min-h-[400px] resize-y font-mono"
      />
      <p className="mt-2 text-xs text-black/30">내용을 직접 수정할 수 있습니다</p>
    </div>
  );
}
