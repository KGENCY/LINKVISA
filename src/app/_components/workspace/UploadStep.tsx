'use client';

import { useCallback } from 'react';
import { useCaseStore } from '@/store/case-store';
import { documentRegistry } from '@/lib/document-registry';
import { readFileAsDataUrl, formatFileSize } from '@/lib/file-utils';
import type { Case, DocumentTypeDef, CaseDocument } from '@/types/case';

type DocWithType = { caseDoc: CaseDocument; docType: DocumentTypeDef };

interface UploadStepProps {
  caseData: Case;
  onNext: () => void;
}

function DocumentSlot({
  docType,
  caseDoc,
  caseId,
}: {
  docType: DocumentTypeDef;
  caseDoc: CaseDocument;
  caseId: string;
}) {
  const uploadFile = useCaseStore((s) => s.uploadFile);
  const hasFile = !!caseDoc.file;

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (!file) return;
      const handle = await readFileAsDataUrl(file);
      uploadFile(caseId, caseDoc.id, handle);
    },
    [caseId, caseDoc.id, uploadFile]
  );

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const handle = await readFileAsDataUrl(file);
      uploadFile(caseId, caseDoc.id, handle);
    },
    [caseId, caseDoc.id, uploadFile]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className={`group relative rounded-xl border-2 border-dashed p-4 transition-all ${
        hasFile
          ? 'border-primary/30 bg-primary/3'
          : 'border-black/10 bg-white hover:border-primary/30 hover:bg-primary/2'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
            hasFile ? 'bg-primary/10 text-primary' : 'bg-black/5 text-black/30'
          }`}
        >
          {hasFile ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium text-black/80">{docType.label}</div>
          {hasFile && caseDoc.file ? (
            <div className="text-xs text-primary/70">
              {caseDoc.file.name} ({formatFileSize(caseDoc.file.size)})
            </div>
          ) : (
            <div className="text-xs text-black/30">드래그 또는 클릭하여 업로드</div>
          )}
        </div>
        {hasFile && (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">완료</span>
        )}
      </div>
      {!hasFile && (
        <input
          type="file"
          className="absolute inset-0 cursor-pointer opacity-0"
          onChange={handleFileSelect}
          accept="image/*,.pdf"
        />
      )}
      {hasFile && (
        <label className="absolute inset-0 cursor-pointer opacity-0">
          <input type="file" className="hidden" onChange={handleFileSelect} accept="image/*,.pdf" />
        </label>
      )}
    </div>
  );
}

export default function UploadStep({ caseData, onNext }: UploadStepProps) {
  const docsWithType = caseData.documents
    .map((cd) => ({
      caseDoc: cd,
      docType: documentRegistry.find((d) => d.id === cd.typeId),
    }))
    .filter((d): d is DocWithType => !!d.docType && d.docType.source === 'upload');

  const foreignerDocs = docsWithType.filter((d) => d.docType.category === 'foreigner');
  const companyDocs = docsWithType.filter((d) => d.docType.category === 'company');

  const totalUpload = docsWithType.length;
  const doneUpload = docsWithType.filter((d) => d.caseDoc.file).length;
  const allUploaded = doneUpload === totalUpload;
  const progress = totalUpload > 0 ? Math.round((doneUpload / totalUpload) * 100) : 0;

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-6 rounded-xl bg-white border border-black/5 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-black/60">
            업로드 진행률
          </span>
          <span className="text-sm font-bold text-primary">
            {doneUpload} / {totalUpload}개 완료
          </span>
        </div>
        <div className="h-2 rounded-full bg-black/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Two column upload */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Foreigner docs */}
        <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0"
                />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-black/70">외국인 서류</h3>
            <span className="ml-auto text-xs text-black/30">
              {foreignerDocs.filter((d) => d.caseDoc.file).length}/{foreignerDocs.length}
            </span>
          </div>
          <div className="space-y-3">
            {foreignerDocs.map(({ caseDoc, docType }) => (
              <DocumentSlot key={caseDoc.id} docType={docType} caseDoc={caseDoc} caseId={caseData.id} />
            ))}
          </div>
        </div>

        {/* Company docs */}
        <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 21h19.5M3.75 3v18m16.5-18v18M5.25 3h13.5M5.25 21V10.5m0 0h4.5m-4.5 0V3m13.5 7.5V3m0 7.5h-4.5m4.5 0V21"
                />
              </svg>
            </div>
            <h3 className="text-sm font-bold text-black/70">사업체 서류</h3>
            <span className="ml-auto text-xs text-black/30">
              {companyDocs.filter((d) => d.caseDoc.file).length}/{companyDocs.length}
            </span>
          </div>
          <div className="space-y-3">
            {companyDocs.map(({ caseDoc, docType }) => (
              <DocumentSlot key={caseDoc.id} docType={docType} caseDoc={caseDoc} caseId={caseData.id} />
            ))}
          </div>
        </div>
      </div>

      {/* Next button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!allUploaded}
          className={`rounded-xl px-8 py-3 text-sm font-semibold transition-all ${
            allUploaded
              ? 'bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark'
              : 'bg-black/5 text-black/30 cursor-not-allowed'
          }`}
        >
          다음: 자동 작성 확인 →
        </button>
      </div>
    </div>
  );
}
