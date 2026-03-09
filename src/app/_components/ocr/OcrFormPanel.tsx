'use client';

import { useState, useEffect } from 'react';
import FormFieldRow from './FormFieldRow';
import type { DocumentTypeDef, CaseDocument } from '@/types/case';
import { runMockOcr } from '@/lib/mock-ocr';
import { useCaseStore } from '@/store/case-store';

interface OcrFormPanelProps {
  docType: DocumentTypeDef | null;
  caseDoc: CaseDocument | null;
  caseId: string;
}

export default function OcrFormPanel({ docType, caseDoc, caseId }: OcrFormPanelProps) {
  const [localFields, setLocalFields] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const setOcrResult = useCaseStore((s) => s.setOcrResult);
  const updateDocumentStatus = useCaseStore((s) => s.updateDocumentStatus);

  useEffect(() => {
    if (caseDoc?.ocrResult) {
      setLocalFields(caseDoc.ocrResult);
    } else {
      setLocalFields({});
    }
  }, [caseDoc?.ocrResult, caseDoc?.id]);

  if (!docType || !caseDoc) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-black/30">
        왼쪽에서 서류를 선택하세요
      </div>
    );
  }

  if (!docType.ocrFields || docType.ocrFields.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="text-sm text-black/40 mb-2">이 서류는 OCR 필드가 없습니다</p>
        <p className="text-xs text-black/30">파일만 업로드하면 됩니다</p>
      </div>
    );
  }

  const handleRunOcr = async () => {
    if (!caseDoc.file) return;
    setIsProcessing(true);
    updateDocumentStatus(caseId, caseDoc.id, 'ocr-processing');
    const result = await runMockOcr(docType.id);
    setOcrResult(caseId, caseDoc.id, result);
    setLocalFields(result);
    setIsProcessing(false);
  };

  const hasFile = !!caseDoc.file;
  const hasOcrResult = !!caseDoc.ocrResult;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold">{docType.label} — OCR 결과</h3>
        {hasFile && !hasOcrResult && (
          <button
            onClick={handleRunOcr}
            disabled={isProcessing}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {isProcessing ? 'OCR 분석 중...' : 'OCR 실행'}
          </button>
        )}
      </div>

      {isProcessing && (
        <div className="mb-4 rounded-lg bg-primary-light/30 p-4 text-center">
          <div className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="mt-2 text-sm text-primary-dark">문서를 분석하고 있습니다...</p>
        </div>
      )}

      <div className="space-y-1">
        {docType.ocrFields.map((field) => (
          <FormFieldRow
            key={field}
            label={field}
            value={localFields[field] ?? ''}
            isAutoFilled={!!caseDoc.ocrResult?.[field]}
            onChange={(val) => {
              const updated = { ...localFields, [field]: val };
              setLocalFields(updated);
              setOcrResult(caseId, caseDoc.id, updated);
            }}
          />
        ))}
      </div>
    </div>
  );
}
