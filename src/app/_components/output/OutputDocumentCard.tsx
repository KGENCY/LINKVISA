import type { CaseDocument, DocumentTypeDef } from '@/types/case';

interface OutputDocumentCardProps {
  caseDoc: CaseDocument;
  docType: DocumentTypeDef;
}

const statusLabels: Record<string, string> = {
  pending: '대기 중',
  uploaded: '업로드 완료',
  'ocr-processing': 'OCR 처리 중',
  'ocr-complete': 'OCR 완료',
  'ai-generating': 'AI 생성 중',
  complete: '완료',
  error: '오류',
};

const statusColors: Record<string, string> = {
  pending: 'bg-black/5 text-black/40',
  uploaded: 'bg-primary-light text-primary-dark',
  'ocr-processing': 'bg-primary-light text-primary-dark',
  'ocr-complete': 'bg-primary-light text-primary-dark',
  'ai-generating': 'bg-primary-light text-primary-dark',
  complete: 'bg-green-50 text-green-700',
  error: 'bg-red-50 text-red-600',
};

export default function OutputDocumentCard({ caseDoc, docType }: OutputDocumentCardProps) {
  const hasDownload = !!caseDoc.file || !!caseDoc.aiContent;

  const handleDownload = () => {
    if (caseDoc.file) {
      const link = document.createElement('a');
      link.href = caseDoc.file.dataUrl;
      link.download = caseDoc.file.name;
      link.click();
    } else if (caseDoc.aiContent) {
      const blob = new Blob([caseDoc.aiContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${docType.label}.txt`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="flex items-center justify-between rounded-lg border border-black/5 bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black/40">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium">{docType.label}</p>
          <span className={`inline-block mt-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[caseDoc.status]}`}>
            {statusLabels[caseDoc.status]}
          </span>
        </div>
      </div>
      {hasDownload && (
        <button
          onClick={handleDownload}
          className="rounded-lg border border-black/10 px-3 py-1.5 text-xs font-medium text-black/60 hover:bg-black/5 transition-colors"
        >
          다운로드
        </button>
      )}
    </div>
  );
}
