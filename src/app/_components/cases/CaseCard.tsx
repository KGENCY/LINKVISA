'use client';

import Link from 'next/link';
import type { Case } from '@/types/case';

const statusLabels: Record<Case['status'], string> = {
  draft: '초안',
  'documents-pending': '서류 대기',
  'ocr-in-progress': 'OCR 진행 중',
  'generation-ready': '생성 대기',
  complete: '완료',
};

const statusStyle: Record<Case['status'], string> = {
  draft: 'bg-black/5 text-black/40',
  'documents-pending': 'bg-primary-light text-primary-dark',
  'ocr-in-progress': 'bg-primary-light text-primary-dark',
  'generation-ready': 'bg-primary-soft text-primary-dark',
  complete: 'bg-primary text-white',
};

export default function CaseCard({ caseData }: { caseData: Case }) {
  const total = caseData.documents.length;
  const done = caseData.documents.filter((d) => d.status === 'complete' || d.status === 'ocr-complete').length;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <Link
      href={`/cases/${caseData.id}`}
      className="block rounded-xl border border-black/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary-dark">
            {caseData.foreignerName[0]}
          </div>
          <div>
            <div className="text-base font-semibold">{caseData.foreignerName}</div>
            <div className="text-sm text-black/40">{caseData.companyName}</div>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[caseData.status]}`}>
          {statusLabels[caseData.status]}
        </span>
      </div>

      <div className="flex items-center justify-between text-sm mb-2">
        <span className="text-black/50">비자: {caseData.visaType}</span>
        <span className="text-black/40">{done}/{total} 서류</span>
      </div>

      <div className="h-1.5 rounded-full bg-black/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </Link>
  );
}
