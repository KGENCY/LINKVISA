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
  const setManualField = useCaseStore((s) => s.setManualField);
  const specialistRole = caseData.manualFields?.specialist_role ?? '';

  const docsWithType = caseData.documents
    .map((cd) => ({
      caseDoc: cd,
      docType: documentRegistry.find((d) => d.id === cd.typeId),
    }))
    .filter((d): d is DocWithType => !!d.docType && d.docType.source === 'upload');

  const foreignerDocs = docsWithType.filter((d) => d.docType.category === 'foreigner');
  const companyDocs = docsWithType.filter((d) => d.docType.category === 'company');

  const doneUpload = docsWithType.filter((d) => d.caseDoc.file).length;
  const totalUpload = docsWithType.length;
  const hasAnyUpload = doneUpload > 0;

  return (
    <div>
      {/* Page title */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black/85">
          고객의 서류를 업로드하세요
        </h2>
        <p className="mt-1 text-sm text-black/40">
          여권, 사업자등록증 등 원본 서류를 올리면 자동으로 공문서가 작성됩니다.
          서류가 아직 없으면 건너뛸 수 있습니다.
        </p>
      </div>

      {/* Specialist role input */}
      <div className="mb-6 rounded-xl bg-white border border-black/5 p-5 shadow-sm">
        <label className="mb-2 flex items-center gap-2 text-sm font-bold text-black/70">
          <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
          전문인력 직종
        </label>
        <p className="mb-3 text-xs text-black/35">
          이 외국인이 사업체에서 어떤 기술자/직종으로 근무하는지 간단히 적어주세요.
        </p>
        <input
          type="text"
          value={specialistRole}
          onChange={(e) => setManualField(caseData.id, 'specialist_role', e.target.value)}
          placeholder="예: 전자공학 기술자, CAD 담당, 소프트웨어 개발자, 용접 기능사"
          className="w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 text-sm text-black/80 placeholder:text-black/25 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
        />
      </div>

      {/* Upload status summary */}
      {doneUpload > 0 && (
        <div className="mb-4 flex items-center gap-2 px-1">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-xs font-medium text-black/40">
            {doneUpload}/{totalUpload}개 업로드 완료
          </span>
        </div>
      )}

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
      <div className="mt-8 flex items-center justify-between">
        {!hasAnyUpload && (
          <span className="text-xs text-black/30">
            서류 없이도 다음 단계로 넘어갈 수 있습니다
          </span>
        )}
        <div className="ml-auto flex items-center gap-3">
          {!hasAnyUpload && (
            <button
              onClick={onNext}
              className="rounded-xl border border-black/10 px-6 py-3 text-sm font-medium text-black/50 hover:bg-black/3 transition-all"
            >
              서류 없이 건너뛰기
            </button>
          )}
          <button
            onClick={onNext}
            className={`rounded-xl px-8 py-3 text-sm font-semibold transition-all ${
              hasAnyUpload
                ? 'bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark'
                : 'bg-primary/80 text-white hover:bg-primary'
            }`}
          >
            다음: 자동 작성 확인 →
          </button>
        </div>
      </div>
    </div>
  );
}
