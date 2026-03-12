'use client';

import type { CaseDocument, DocumentTypeDef } from '@/types/case';

interface UploadedDocCardProps {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
  index: number;
}

export default function UploadedDocCard({
  docType,
  caseDoc,
  index,
}: UploadedDocCardProps) {
  const hasFile = !!caseDoc.file;
  const isComplete =
    hasFile || caseDoc.status === 'ocr-complete' || caseDoc.status === 'complete';

  const handlePrint = () => {
    if (!caseDoc.file?.dataUrl) return;

    if (caseDoc.file.type === 'application/pdf') {
      const printWindow = window.open(caseDoc.file.dataUrl, '_blank');
      if (printWindow) {
        printWindow.addEventListener('load', () => printWindow.print());
      }
      return;
    }

    if (caseDoc.file.type.startsWith('image/')) {
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;
      printWindow.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${docType.label}</title>
<style>
  body { margin: 0; display: flex; justify-content: center; align-items: flex-start; min-height: 100vh; background: #fff; }
  img { max-width: 100%; height: auto; }
  @media print { body { margin: 0; } img { max-width: 100%; } }
</style></head>
<body><img src="${caseDoc.file.dataUrl}" alt="${docType.label}" /></body></html>`);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
  };

  const handleDownload = () => {
    if (!caseDoc.file?.dataUrl) return;
    const a = document.createElement('a');
    a.href = caseDoc.file.dataUrl;
    a.download = caseDoc.file.name;
    a.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const fileIcon = () => {
    if (!hasFile) {
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.04]">
          <svg className="h-5 w-5 text-black/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        </div>
      );
    }

    const isPdf = caseDoc.file!.type === 'application/pdf';
    const isImage = caseDoc.file!.type.startsWith('image/');

    if (isImage && caseDoc.file!.dataUrl) {
      return (
        <div className="h-10 w-10 overflow-hidden rounded-xl border border-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={caseDoc.file!.dataUrl}
            alt={docType.label}
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
          isPdf ? 'bg-red-50' : 'bg-blue-50'
        }`}
      >
        <span
          className={`text-xs font-bold ${
            isPdf ? 'text-red-500' : 'text-blue-500'
          }`}
        >
          {isPdf ? 'PDF' : 'FILE'}
        </span>
      </div>
    );
  };

  return (
    <div
      className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition-all hover:border-black/10"
      style={{ animation: `fadeInUp 0.35s ease-out ${index * 60}ms both` }}
    >
      <div className="flex items-start gap-3">
        {fileIcon()}

        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-black/75">
            {docType.label}
          </div>
          {hasFile ? (
            <div className="mt-0.5 flex items-center gap-2 text-[12px] text-black/35">
              <span className="truncate">{caseDoc.file!.name}</span>
              <span>·</span>
              <span className="shrink-0">{formatSize(caseDoc.file!.size)}</span>
            </div>
          ) : (
            <div className="mt-0.5 text-[12px] text-black/25">파일 없음</div>
          )}
        </div>

        {/* 상태 뱃지 */}
        {isComplete ? (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50">
            <svg
              className="h-3.5 w-3.5 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
        ) : (
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-black/10" />
        )}
      </div>

      {/* 액션 버튼들 */}
      {hasFile && (
        <div className="mt-3 flex gap-2 border-t border-black/[0.04] pt-3">
          <button
            onClick={handlePrint}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[13px] font-medium text-black/45 hover:bg-black/[0.03] hover:text-black/65"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
            </svg>
            인쇄
          </button>
          <div className="w-px bg-black/[0.06]" />
          <button
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[13px] font-medium text-black/45 hover:bg-black/[0.03] hover:text-black/65"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            다운로드
          </button>
        </div>
      )}
    </div>
  );
}
