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
  const aiDocs = all.filter((d) => d.docType.source === 'ai-generate');

  return { ocrDocs, aiDocs };
}

export default function ReviewStep({ caseData, onNext, onPrev }: ReviewStepProps) {
  const [processingIds, setProcessingIds] = useState<Set<string>>(new Set());
  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  const autoProcessedRef = useRef(false);
  const setOcrResult = useCaseStore((s) => s.setOcrResult);
  const setAiContent = useCaseStore((s) => s.setAiContent);

  const { ocrDocs, aiDocs } = useDocsWithType(caseData);

  const ocrDoneCount = ocrDocs.filter((d) => d.caseDoc.ocrResult).length;
  const aiDoneCount = aiDocs.filter((d) => d.caseDoc.aiContent).length;
  const allOcrDone = ocrDoneCount === ocrDocs.length;
  const allAiDone = aiDoneCount === aiDocs.length;
  const allDone = allOcrDone && allAiDone;

  const totalSteps = ocrDocs.length + aiDocs.length;
  const doneSteps = ocrDoneCount + aiDoneCount;
  const progress = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  useEffect(() => {
    if (autoProcessedRef.current) return;
    autoProcessedRef.current = true;

    const caseId = caseData.id;
    const manualFields = caseData.manualFields;

    (async () => {
      // Process OCR docs with staggered timing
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

      // Then generate AI docs sequentially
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

  const isWorking = processingIds.size > 0 || generatingIds.size > 0;

  return (
    <div>
      {/* Live progress banner */}
      <div className="mb-6 rounded-xl bg-white border border-black/5 p-5 shadow-sm">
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
                    : 'AI가 문서를 작성하는 중...'}
                </span>
              </>
            ) : allDone ? (
              <>
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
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
        <div className="h-2 rounded-full bg-black/5 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              allDone ? 'bg-green-500' : 'bg-primary'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2.5 flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${allOcrDone ? 'bg-green-500' : processingIds.size > 0 ? 'bg-primary animate-pulse' : 'bg-black/15'}`} />
            <span className="text-xs text-black/40">OCR 추출 {ocrDoneCount}/{ocrDocs.length}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${allAiDone ? 'bg-green-500' : generatingIds.size > 0 ? 'bg-primary animate-pulse' : 'bg-black/15'}`} />
            <span className="text-xs text-black/40">AI 생성 {aiDoneCount}/{aiDocs.length}</span>
          </div>
        </div>
      </div>

      {/* Section: Official form previews */}
      {ocrDocs.length > 0 && (
        <div className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <svg className="h-4 w-4 text-black/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <h3 className="text-sm font-bold text-black/60">공문서 자동 작성</h3>
            <span className="text-xs text-black/30">업로드한 서류 데이터가 양식에 반영됩니다</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ocrDocs.map(({ caseDoc, docType }) => (
              <OfficialFormPreview
                key={caseDoc.id}
                documentTypeId={docType!.id}
                caseDoc={caseDoc}
                isProcessing={processingIds.has(caseDoc.id)}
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
          다음: 공문서 완성 →
        </button>
      </div>
    </div>
  );
}
