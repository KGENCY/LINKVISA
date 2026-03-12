'use client';

import { useState, useEffect } from 'react';
import type { CaseDocument, DocumentTypeDef } from '@/types/case';
import { useCaseStore } from '@/store/case-store';
import ModalOverlay from '@/app/cases/_components/shared/ModalOverlay';

interface DocumentEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  docType: DocumentTypeDef | null;
  caseDoc: CaseDocument | null;
  caseId: string;
}

export default function DocumentEditModal({
  isOpen,
  onClose,
  docType,
  caseDoc,
  caseId,
}: DocumentEditModalProps) {
  const setOcrResult = useCaseStore((s) => s.setOcrResult);
  const setAiContent = useCaseStore((s) => s.setAiContent);

  const [editingFields, setEditingFields] = useState<Record<string, string>>({});
  const [editingContent, setEditingContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (caseDoc && docType) {
      if (docType.source === 'form-generate' && caseDoc.ocrResult) {
        setEditingFields({ ...caseDoc.ocrResult });
      }
      if (docType.source === 'ai-generate') {
        setEditingContent(caseDoc.aiContent ?? '');
      }
      setIsEditing(false);
      setSaved(false);
    }
  }, [caseDoc, docType]);

  if (!docType || !caseDoc) return null;

  const handleSave = () => {
    if (docType.source === 'form-generate') {
      setOcrResult(caseId, caseDoc.id, editingFields);
    } else if (docType.source === 'ai-generate') {
      setAiContent(caseId, caseDoc.id, editingContent);
    }
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    let bodyContent = '';
    if (docType.source === 'form-generate') {
      const data = isEditing ? editingFields : (caseDoc.ocrResult ?? {});
      const rows = Object.entries(data)
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 16px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:500;width:180px;white-space:nowrap">${k}</td><td style="padding:8px 16px;border:1px solid #e5e7eb">${v}</td></tr>`
        )
        .join('');
      bodyContent = `<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>`;
    } else if (docType.source === 'ai-generate') {
      const text = isEditing ? editingContent : (caseDoc.aiContent ?? '');
      bodyContent = `<pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;line-height:1.8">${text}</pre>`;
    }

    printWindow.document.write(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${docType.label}</title>
<style>
  body { font-family: -apple-system, "Malgun Gothic", sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #222; }
  h1 { font-size: 22px; text-align: center; margin-bottom: 32px; }
  @media print { body { margin: 20px; } }
</style></head>
<body><h1>${docType.label}</h1>${bodyContent}</body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose} title={docType.label} size="xl">
      {/* 문서 내용 */}
      <div className="mt-2">
        {docType.source === 'form-generate' && (
          <div className="max-h-[55vh] overflow-y-auto rounded-xl border border-black/[0.04] bg-[#FAFAF8] p-5">
            <div className="space-y-3">
              {Object.entries(isEditing ? editingFields : (caseDoc.ocrResult ?? {})).map(
                ([field, value]) => (
                  <div
                    key={field}
                    className="flex items-center gap-4 rounded-lg px-1"
                  >
                    <span className="w-[140px] shrink-0 text-sm font-medium text-black/45">
                      {field}
                    </span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editingFields[field] ?? ''}
                        onChange={(e) =>
                          setEditingFields((prev) => ({
                            ...prev,
                            [field]: e.target.value,
                          }))
                        }
                        className="flex-1 rounded-lg border border-black/10 bg-white px-3 py-2 text-sm text-black/80 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
                      />
                    ) : (
                      <span className="flex-1 text-sm font-medium text-black/80">
                        {value}
                      </span>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {docType.source === 'ai-generate' && (
          <div className="max-h-[55vh] overflow-y-auto rounded-xl border border-black/[0.04] bg-[#FAFAF8] p-5">
            {isEditing ? (
              <textarea
                value={editingContent}
                onChange={(e) => setEditingContent(e.target.value)}
                className="min-h-[300px] w-full resize-y rounded-lg border border-black/10 bg-white p-4 font-sans text-sm leading-[1.8] text-black/80 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
              />
            ) : (
              <pre className="whitespace-pre-wrap font-sans text-sm leading-[1.8] text-black/70">
                {caseDoc.aiContent}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* 하단 액션 버튼들 */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={() => {
                  setIsEditing(false);
                  if (caseDoc.ocrResult)
                    setEditingFields({ ...caseDoc.ocrResult });
                  setEditingContent(caseDoc.aiContent ?? '');
                }}
                className="rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium text-black/50 hover:bg-black/[0.03]"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark"
              >
                저장
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-black/[0.03]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                />
              </svg>
              수정
            </button>
          )}
          {saved && (
            <span className="flex items-center gap-1 text-sm text-green-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              저장 완료
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-black/[0.03]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z"
              />
            </svg>
            인쇄
          </button>
          <button className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark">
            다운로드 (PDF)
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}
