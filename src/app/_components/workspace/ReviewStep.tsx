'use client';

import { useState, useEffect, useRef } from 'react';
import { useCaseStore } from '@/store/case-store';
import { documentRegistry } from '@/lib/document-registry';
import { runMockOcr } from '@/lib/mock-ocr';
import { runMockAiGenerate } from '@/lib/mock-ai-generate';
import OfficialFormPreview from './OfficialFormPreview';
import AiGenerationPreview from './AiGenerationPreview';
import type { Case, DocumentTypeDef } from '@/types/case';

interface ReviewStepProps {
  caseData: Case;
  onNext: () => void;
  onPrev: () => void;
}

type DocWithType = { caseDoc: Case['documents'][number]; docType: DocumentTypeDef };

function useDocsWithType(caseData: Case) {
  const all = caseData.documents
    .map((cd) => ({
      caseDoc: cd,
      docType: documentRegistry.find((d) => d.id === cd.typeId),
    }))
    .filter((d): d is DocWithType => !!d.docType);

  const ocrDocs = all.filter(
    (d) => d.docType.source === 'upload' && d.docType.ocrFields && d.docType.ocrFields.length > 0
  );
  const formGenDocs = all.filter((d) => d.docType.source === 'form-generate');
  const aiDocs = all.filter((d) => d.docType.source === 'ai-generate');

  return { ocrDocs, formGenDocs, aiDocs };
}

export default function ReviewStep({ caseData, onNext, onPrev }: ReviewStepProps) {
  const [processingIds, setProcessingIds] = useState<Set<string>>(new Set());
  const [formGenProcessingIds, setFormGenProcessingIds] = useState<Set<string>>(new Set());
  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  const autoProcessedRef = useRef(false);
  const setOcrResult = useCaseStore((s) => s.setOcrResult);
  const setAiContent = useCaseStore((s) => s.setAiContent);

  const { ocrDocs, formGenDocs, aiDocs } = useDocsWithType(caseData);

  const ocrDoneCount = ocrDocs.filter((d) => d.caseDoc.ocrResult).length;
  const formGenDoneCount = formGenDocs.filter((d) => d.caseDoc.ocrResult).length;
  const aiDoneCount = aiDocs.filter((d) => d.caseDoc.aiContent).length;
  const allOcrDone = ocrDoneCount === ocrDocs.length;
  const allFormGenDone = formGenDoneCount === formGenDocs.length;
  const allAiDone = aiDoneCount === aiDocs.length;
  const allDone = allOcrDone && allFormGenDone && allAiDone;

  const totalSteps = ocrDocs.length + formGenDocs.length + aiDocs.length;
  const doneSteps = ocrDoneCount + formGenDoneCount + aiDoneCount;
  const progress = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  const [showComplete, setShowComplete] = useState(false);

  useEffect(() => {
    if (allDone && totalSteps > 0) {
      const timer = setTimeout(() => setShowComplete(true), 300);
      return () => clearTimeout(timer);
    }
  }, [allDone, totalSteps]);

  useEffect(() => {
    if (autoProcessedRef.current) return;
    autoProcessedRef.current = true;

    const caseId = caseData.id;
    const manualFields = caseData.manualFields;

    (async () => {
      // 1. Process OCR docs with staggered timing
      for (const d of ocrDocs.filter((d) => !d.caseDoc.ocrResult && d.caseDoc.file)) {
        setProcessingIds((prev) => new Set([...prev, d.caseDoc.id]));
        const result = await runMockOcr(d.docType.id);
        setOcrResult(caseId, d.caseDoc.id, result);
        setProcessingIds((prev) => {
          const next = new Set(prev);
          next.delete(d.caseDoc.id);
          return next;
        });
        await new Promise((r) => setTimeout(r, 400));
      }

      // 2. Process form-generate docs (통합신청서, 직업신고서, 신원보증서, 거주숙소 확인서)
      for (const d of formGenDocs.filter((d) => !d.caseDoc.ocrResult)) {
        setFormGenProcessingIds((prev) => new Set([...prev, d.caseDoc.id]));
        const result = await runMockOcr(d.docType.id);
        setOcrResult(caseId, d.caseDoc.id, result);
        setFormGenProcessingIds((prev) => {
          const next = new Set(prev);
          next.delete(d.caseDoc.id);
          return next;
        });
        await new Promise((r) => setTimeout(r, 600));
      }

      // 3. Then generate AI docs sequentially
      for (const d of aiDocs.filter((d) => !d.caseDoc.aiContent)) {
        setGeneratingIds((prev) => new Set([...prev, d.caseDoc.id]));
        const content = await runMockAiGenerate(d.docType.id, '', manualFields);
        setAiContent(caseId, d.caseDoc.id, content);
        setGeneratingIds((prev) => {
          const next = new Set(prev);
          next.delete(d.caseDoc.id);
          return next;
        });
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isWorking = processingIds.size > 0 || formGenProcessingIds.size > 0 || generatingIds.size > 0;

  // Check if any upload documents have files
  const uploadDocs = caseData.documents.filter((d) => {
    const def = documentRegistry.find((r) => r.id === d.typeId);
    return def && def.source === 'upload';
  });
  const hasAnyUpload = uploadDocs.some((d) => d.file);

  if (!hasAnyUpload) {
    return (
      <div>
        {/* Page title */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-black/85">
            자동 작성 확인
          </h2>
          <p className="mt-1 text-sm text-black/40">
            업로드된 서류를 기반으로 공문서를 자동 작성합니다.
          </p>
        </div>

        {/* No documents warning */}
        <div className="mb-6 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
            <svg className="h-7 w-7 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="mb-2 text-base font-bold text-amber-800">
            업로드된 서류가 없습니다
          </h3>
          <p className="mb-5 text-sm text-amber-700/70">
            서류를 업로드해야 OCR 추출 및 자동 작성이 가능합니다.<br/>
            서류를 먼저 업로드하거나, 추가 정보를 직접 입력하세요.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onPrev}
              className="rounded-xl bg-amber-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 transition-colors"
            >
              ← 서류 업로드하러 가기
            </button>
            <button
              onClick={onNext}
              className="rounded-xl border border-black/10 px-6 py-2.5 text-sm font-medium text-black/50 hover:bg-black/3 transition-colors"
            >
              건너뛰고 추가 정보 입력 →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page title */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black/85">
          자동 작성 확인
        </h2>
        <p className="mt-1 text-sm text-black/40">
          업로드된 서류에서 데이터를 추출하고, 공문서를 자동으로 작성합니다.
        </p>
      </div>

      {/* Live progress banner */}
      <div className={`mb-6 rounded-xl bg-white border p-5 shadow-sm transition-all duration-500 ${
        showComplete ? 'border-green-200 bg-green-50/30' : 'border-black/5'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {isWorking ? (
              <>
                <div className="relative h-5 w-5">
                  <div className="absolute inset-0 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                </div>
                <span className="text-sm font-medium text-black/70">
                  {processingIds.size > 0
                    ? '서류를 분석하고 공문서에 채우는 중...'
                    : formGenProcessingIds.size > 0
                      ? 'E-7 신청 서류를 자동으로 작성하는 중...'
                      : 'AI가 문서를 작성하는 중...'}
                </span>
              </>
            ) : allDone ? (
              <>
                <div className={`flex h-5 w-5 items-center justify-center rounded-full bg-green-500 transition-transform duration-500 ${showComplete ? 'scale-110' : ''}`}>
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-green-700">모든 공문서 작성이 완료되었습니다</span>
              </>
            ) : (
              <span className="text-sm font-medium text-black/50">처리 대기 중</span>
            )}
          </div>
          <span className="text-sm font-bold text-primary">{doneSteps}/{totalSteps}</span>
        </div>
        <div className="h-2 rounded-full bg-black/5 overflow-hidden relative">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              allDone ? 'bg-green-500' : 'bg-primary'
            }`}
            style={{ width: `${progress}%` }}
          />
          {isWorking && (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                animation: 'shimmer 1.5s infinite',
              }}
            />
          )}
        </div>
        <div className="mt-2.5 flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${allOcrDone ? 'bg-green-500' : processingIds.size > 0 ? 'bg-primary animate-pulse' : 'bg-black/15'}`} />
            <span className="text-xs text-black/40">OCR 추출 {ocrDoneCount}/{ocrDocs.length}</span>
          </div>
          {formGenDocs.length > 0 && (
            <div className="flex items-center gap-1.5">
              <div className={`h-2 w-2 rounded-full ${allFormGenDone ? 'bg-green-500' : formGenProcessingIds.size > 0 ? 'bg-primary animate-pulse' : 'bg-black/15'}`} />
              <span className="text-xs text-black/40">서류 작성 {formGenDoneCount}/{formGenDocs.length}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${allAiDone ? 'bg-green-500' : generatingIds.size > 0 ? 'bg-primary animate-pulse' : 'bg-black/15'}`} />
            <span className="text-xs text-black/40">AI 생성 {aiDoneCount}/{aiDocs.length}</span>
          </div>
        </div>
      </div>

      {/* Section: E-7 Form-generate documents */}
      {formGenDocs.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <svg className="h-4 w-4 text-black/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
            </svg>
            <h3 className="text-sm font-bold text-black/60">E-7 신청 서류 자동 작성</h3>
            <span className="text-xs text-black/30">추출된 데이터를 기반으로 양식이 자동으로 채워집니다</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {formGenDocs.map(({ caseDoc, docType }) => (
              <OfficialFormPreview
                key={caseDoc.id}
                documentTypeId={docType!.id}
                caseDoc={caseDoc}
                isProcessing={formGenProcessingIds.has(caseDoc.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Section: AI generated documents */}
      {aiDocs.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <svg className="h-4 w-4 text-black/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            <h3 className="text-sm font-bold text-black/60">AI 문서 자동 생성</h3>
            <span className="text-xs text-black/30">추출된 데이터를 기반으로 문서를 작성합니다</span>
          </div>
          <div className="space-y-4">
            {aiDocs.map(({ caseDoc, docType }) => (
              <AiGenerationPreview
                key={caseDoc.id}
                docType={docType}
                caseDoc={caseDoc}
                isGenerating={generatingIds.has(caseDoc.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={onPrev}
          className="rounded-xl border border-black/10 px-6 py-3 text-sm font-medium text-black/50 hover:bg-black/3"
        >
          ← 서류 업로드
        </button>
        <button
          onClick={onNext}
          disabled={!allDone}
          className={`rounded-xl px-8 py-3 text-sm font-semibold transition-all ${
            allDone
              ? 'bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark'
              : 'bg-black/5 text-black/30 cursor-not-allowed'
          }`}
        >
          다음: 추가 정보 입력 →
        </button>
      </div>
    </div>
  );
}
