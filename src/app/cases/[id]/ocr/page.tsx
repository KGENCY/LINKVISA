'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '@/shared/AppHeader';
// StepIndicator moved to workspace
import SplitScreen from '@/shared/SplitScreen';
import DocumentTypeSelector from '@/app/_components/ocr/DocumentTypeSelector';
import FileDropZone from '@/app/_components/ocr/FileDropZone';
import OcrFormPanel from '@/app/_components/ocr/OcrFormPanel';
import { useCaseStore } from '@/store/case-store';
import { getUploadDocumentsForVisa } from '@/lib/document-registry';
import type { FileHandle } from '@/types/case';

export default function OcrPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const caseData = useCaseStore((s) => s.getCase(id));
  const uploadFile = useCaseStore((s) => s.uploadFile);
  const [selectedDocTypeId, setSelectedDocTypeId] = useState<string | null>(null);

  if (!caseData) {
    return (
      <div className="min-h-screen">
        <AppHeader />
        <main className="mx-auto max-w-6xl px-6 py-10">
          <p className="text-black/40">케이스를 찾을 수 없습니다.</p>
        </main>
      </div>
    );
  }

  const uploadDocs = getUploadDocumentsForVisa(caseData.visaType);
  const selectedDocType = uploadDocs.find((d) => d.id === selectedDocTypeId) ?? null;
  const selectedCaseDoc = caseData.documents.find((d) => d.typeId === selectedDocTypeId) ?? null;

  const handleFileUpload = (file: FileHandle) => {
    if (selectedCaseDoc) {
      uploadFile(caseData.id, selectedCaseDoc.id, file);
    }
  };

  const uploadedCount = caseData.documents.filter(
    (d) => d.status !== 'pending' && uploadDocs.some((ud) => ud.id === d.typeId)
  ).length;
  const allUploaded = uploadedCount === uploadDocs.length;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-2 text-sm text-black/40">
          케이스 · {caseData.foreignerName} · {caseData.visaType}
        </div>
        <h1 className="text-2xl font-bold mb-6">서류 업로드 & OCR 자동작성</h1>
        {/* Step indicator now in workspace */}

        <SplitScreen
          left={
            <div className="space-y-6">
              <DocumentTypeSelector
                documents={uploadDocs}
                caseDocuments={caseData.documents}
                selectedId={selectedDocTypeId}
                onSelect={setSelectedDocTypeId}
              />
              {selectedDocType && selectedCaseDoc && (
                <div className="border-t border-black/5 pt-4">
                  <h4 className="text-xs font-semibold text-black/40 uppercase tracking-wider mb-3">파일 업로드</h4>
                  <FileDropZone
                    onFileSelect={handleFileUpload}
                    currentFile={selectedCaseDoc.file}
                  />
                </div>
              )}
            </div>
          }
          right={
            <OcrFormPanel
              docType={selectedDocType}
              caseDoc={selectedCaseDoc}
              caseId={caseData.id}
            />
          }
        />

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => router.push(`/cases/${id}`)}
            className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-white"
          >
            ← 케이스 상세
          </button>
          <button
            onClick={() => router.push(`/cases/${id}/generate`)}
            disabled={!allUploaded}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed"
          >
            AI 문서 생성으로 →
          </button>
        </div>
      </main>
    </div>
  );
}
