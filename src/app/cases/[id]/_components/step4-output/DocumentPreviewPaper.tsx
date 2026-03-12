'use client';

import type { CaseDocument, DocumentTypeDef } from '@/types/case';

interface DocumentPreviewPaperProps {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
  truncated?: boolean;
}

export default function DocumentPreviewPaper({
  docType,
  caseDoc,
  truncated = false,
}: DocumentPreviewPaperProps) {
  if (docType.source === 'form-generate') {
    const fields = caseDoc.ocrResult ? Object.entries(caseDoc.ocrResult) : [];
    const displayFields = truncated ? fields.slice(0, 6) : fields;

    if (truncated) {
      return (
        <div className="paper-fade-bottom h-[200px] overflow-hidden rounded-xl border border-black/[0.04] bg-[#FAFAF8] px-4 py-3">
          <div className="mb-3 border-b border-black/[0.06] pb-2 text-center text-[13px] font-bold tracking-wide text-black/40">
            {docType.label}
          </div>
          <div className="space-y-2">
            {displayFields.map(([field, value]) => (
              <div key={field} className="flex gap-2 text-[13px]">
                <span className="w-[72px] shrink-0 text-black/30">{field}</span>
                <span className="truncate font-medium text-black/70">{value}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="max-h-[60vh] overflow-y-auto rounded-xl border border-black/[0.04] bg-[#FAFAF8] p-6">
        <div className="mb-5 text-center text-base font-semibold text-black/70">
          {docType.label}
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          {fields.map(([field, value]) => (
            <div key={field} className="flex flex-col gap-0.5">
              <span className="text-sm text-black/40">{field}</span>
              <span className="text-sm font-medium text-black/80">{value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (docType.source === 'ai-generate') {
    const content = caseDoc.aiContent ?? '';

    if (truncated) {
      return (
        <div className="paper-fade-bottom h-[200px] overflow-hidden rounded-xl border border-black/[0.04] bg-[#FAFAF8] px-4 py-3">
          <div className="mb-3 border-b border-black/[0.06] pb-2 text-center text-[13px] font-bold tracking-wide text-black/40">
            {docType.label}
          </div>
          <p className="text-[13px] leading-[1.7] text-black/55">{content.slice(0, 160)}</p>
        </div>
      );
    }

    return (
      <div className="max-h-[60vh] overflow-y-auto rounded-xl border border-black/[0.04] bg-[#FAFAF8] p-6">
        <div className="mb-5 text-center text-base font-semibold text-black/70">
          {docType.label}
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-[1.8] text-black/70">
          {content}
        </pre>
      </div>
    );
  }

  return null;
}
