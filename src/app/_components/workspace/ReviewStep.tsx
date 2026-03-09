'use client';

import { useState, useEffect, useRef } from 'react';
import { useCaseStore } from '@/store/case-store';
import { documentRegistry } from '@/lib/document-registry';
import { runMockOcr } from '@/lib/mock-ocr';
import { runMockAiGenerate } from '@/lib/mock-ai-generate';
import AutoFillShowcase from './AutoFillShowcase';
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
  const [showShowcase, setShowShowcase] = useState(true);
  const [processingIds, setProcessingIds] = useState<Set<string>>(new Set());
  const [formGenProcessingIds, setFormGenProcessingIds] = useState<Set<string>>(new Set());
  const [generatingIds, setGeneratingIds] = useState<Set<string>>(new Set());
  const autoProcessedRef = useRef(false);
  const setOcrResult = useCaseStore((s) => s.setOcrResult);
  const setAiContent = useCaseStore((s) => s.setAiContent);

  const { ocrDocs, formGenDocs, aiDocs } = useDocsWithType(caseData);

  // Check if any upload documents have files
  const uploadDocs = caseData.documents.filter((d) => {
    const def = documentRegistry.find((r) => r.id === d.typeId);
    return def && def.source === 'upload';
  });
  const hasAnyUpload = uploadDocs.some((d) => d.file);

  // Process documents in background while showcase is playing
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

  // Handle showcase complete → go to next step
  const handleShowcaseComplete = () => {
    setShowShowcase(false);
    onNext();
  };

  // No documents warning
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

  // Show the fullscreen showcase
  if (showShowcase) {
    return <AutoFillShowcase onComplete={handleShowcaseComplete} />;
  }

  // This state should not normally be reached since we navigate to next step after showcase
  // But keeping as fallback
  return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
          <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-black/85 mb-2">자동 작성 완료</h3>
        <p className="text-sm text-black/50 mb-6">추가 정보를 입력하면 공문서가 완성됩니다.</p>
        <button
          onClick={onNext}
          className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
        >
          추가 정보 입력 →
        </button>
      </div>
    </div>
  );
}
