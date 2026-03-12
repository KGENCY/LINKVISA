'use client';

import type { CaseDocument, DocumentTypeDef } from '@/types/case';
import DocumentPreviewPaper from './DocumentPreviewPaper';

interface GeneratedDocCardProps {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
  index: number;
  onInspect: () => void;
}

export default function GeneratedDocCard({
  docType,
  caseDoc,
  index,
  onInspect,
}: GeneratedDocCardProps) {
  const handlePrint = (e: React.MouseEvent) => {
    e.stopPropagation();
    printDocument(docType, caseDoc);
  };

  return (
    <div
      className="group cursor-pointer rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:border-primary/15 hover:shadow-md"
      style={{ animation: `fadeInUp 0.4s ease-out ${index * 80}ms both` }}
      onClick={onInspect}
    >
      {/* 문서 미리보기 영역 */}
      <div className="p-4 pb-0">
        <DocumentPreviewPaper docType={docType} caseDoc={caseDoc} truncated />
      </div>

      {/* 하단 정보 + 액션 */}
      <div className="flex items-center justify-between p-4 pt-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-bold text-black/80">
            {docType.label}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            <span className="text-[13px] text-green-600">작성 완료</span>
          </div>
        </div>

        <div className="flex shrink-0 gap-1.5">
          <button
            onClick={handlePrint}
            title="인쇄"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-black/30 hover:bg-black/[0.04] hover:text-black/60"
          >
            <svg
              className="h-[18px] w-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"
              />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onInspect();
            }}
            title="확인 / 수정"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-primary/60 hover:bg-primary/5 hover:text-primary"
          >
            <svg
              className="h-[18px] w-[18px]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function printDocument(docType: DocumentTypeDef, caseDoc: CaseDocument) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  let bodyContent = '';

  if (docType.source === 'form-generate' && caseDoc.ocrResult) {
    const rows = Object.entries(caseDoc.ocrResult)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 16px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:500;width:180px;white-space:nowrap">${k}</td><td style="padding:8px 16px;border:1px solid #e5e7eb">${v}</td></tr>`
      )
      .join('');
    bodyContent = `<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>`;
  } else if (docType.source === 'ai-generate' && caseDoc.aiContent) {
    bodyContent = `<pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;line-height:1.8">${caseDoc.aiContent}</pre>`;
  }

  printWindow.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${docType.label}</title>
<style>
  body { font-family: -apple-system, "Malgun Gothic", sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #222; }
  h1 { font-size: 22px; text-align: center; margin-bottom: 32px; }
  @media print { body { margin: 20px; } }
</style></head>
<body><h1>${docType.label}</h1>${bodyContent}</body></html>`);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}
