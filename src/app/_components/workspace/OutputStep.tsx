'use client';

import { useState } from 'react';
import { documentRegistry } from '@/lib/document-registry';
import type { Case, CaseDocument, DocumentTypeDef } from '@/types/case';

type DocWithType = { caseDoc: CaseDocument; docType: DocumentTypeDef };

interface OutputStepProps {
  caseData: Case;
  onPrev: () => void;
}

function OutputDocCard({
  docType,
  caseDoc,
}: {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
}) {
  const [showPreview, setShowPreview] = useState(false);
  const isComplete = caseDoc.status === 'complete' || caseDoc.status === 'ocr-complete' || !!caseDoc.file;

  const categoryColors: Record<string, string> = {
    foreigner: 'bg-blue-50 text-blue-600',
    company: 'bg-emerald-50 text-emerald-600',
    generated: 'bg-violet-50 text-violet-600',
  };

  const categoryLabels: Record<string, string> = {
    foreigner: '외국인',
    company: '사업체',
    generated: 'AI 생성',
  };

  return (
    <>
      <div className="flex items-center gap-4 rounded-xl border border-black/5 bg-white p-4 shadow-sm">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${isComplete ? 'bg-green-50 text-green-600' : 'bg-black/5 text-black/30'}`}>
          {isComplete ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-black/80">{docType.label}</div>
          <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${categoryColors[docType.category]}`}>
            {categoryLabels[docType.category]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {(caseDoc.ocrResult || caseDoc.aiContent) && (
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="rounded-lg border border-black/10 px-3 py-1.5 text-xs font-medium text-black/50 hover:bg-black/3"
            >
              {showPreview ? '닫기' : '미리보기'}
            </button>
          )}
          <button className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20">
            다운로드
          </button>
        </div>
      </div>

      {showPreview && (
        <div className="mx-4 -mt-1 mb-2 rounded-b-xl border border-t-0 border-black/5 bg-black/2 p-5">
          {caseDoc.ocrResult && (
            <div className="grid gap-2">
              {Object.entries(caseDoc.ocrResult).map(([field, value]) => (
                <div key={field} className="flex gap-3 text-sm">
                  <span className="w-28 shrink-0 text-black/40">{field}</span>
                  <span className="font-medium text-black/70">{value}</span>
                </div>
              ))}
            </div>
          )}
          {caseDoc.aiContent && (
            <pre className="whitespace-pre-wrap text-sm leading-relaxed text-black/70 font-sans">
              {caseDoc.aiContent}
            </pre>
          )}
        </div>
      )}
    </>
  );
}

export default function OutputStep({ caseData, onPrev }: OutputStepProps) {
  const docsWithType = caseData.documents
    .map((cd) => ({
      caseDoc: cd,
      docType: documentRegistry.find((d) => d.id === cd.typeId),
    }))
    .filter((d): d is DocWithType => !!d.docType);

  const totalDocs = docsWithType.length;
  const completeDocs = docsWithType.filter(
    (d) => d.caseDoc.file || d.caseDoc.ocrResult || d.caseDoc.aiContent
  ).length;

  return (
    <div>
      {/* Page title */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black/85">
          공문서 완성 및 다운로드
        </h2>
        <p className="mt-1 text-sm text-black/40">
          작성된 공문서를 확인하고 다운로드하세요.
        </p>
      </div>

      {/* Completion banner */}
      <div className="mb-6 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/10 p-6 text-center">
        <div className="mb-2 text-3xl">
          {completeDocs === totalDocs ? '🎉' : '📋'}
        </div>
        <h2 className="text-lg font-bold text-black/80">
          {completeDocs === totalDocs
            ? '모든 서류가 완성되었습니다!'
            : `${completeDocs}/${totalDocs}개 서류가 준비되었습니다`}
        </h2>
        <p className="mt-1 text-sm text-black/40">
          업로드한 서류가 공문서 양식에 자동으로 채워졌습니다
        </p>
      </div>

      {/* Document list */}
      <div className="space-y-3">
        {docsWithType.map(({ caseDoc, docType }) => (
          <OutputDocCard key={caseDoc.id} docType={docType} caseDoc={caseDoc} />
        ))}
      </div>

      {/* Actions */}
      <div className="mt-8 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="rounded-xl border border-black/10 px-6 py-3 text-sm font-medium text-black/50 hover:bg-black/3"
        >
          ← 추가 정보 입력
        </button>
        <button className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark">
          전체 다운로드 (ZIP)
        </button>
      </div>
    </div>
  );
}
