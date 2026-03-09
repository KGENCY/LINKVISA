'use client';

import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '@/shared/AppHeader';
// StepIndicator moved to workspace
import SplitScreen from '@/shared/SplitScreen';
import GenerateDocSelector from '@/app/_components/generate/GenerateDocSelector';
import ContextInputArea from '@/app/_components/generate/ContextInputArea';
import AiDocumentPreview from '@/app/_components/generate/AiDocumentPreview';
import { useCaseStore } from '@/store/case-store';
import { getGenerateDocumentsForVisa } from '@/lib/document-registry';
import { runMockAiGenerate } from '@/lib/mock-ai-generate';

export default function GeneratePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const caseData = useCaseStore((s) => s.getCase(id));
  const setAiContent = useCaseStore((s) => s.setAiContent);
  const [selectedDocTypeId, setSelectedDocTypeId] = useState<string | null>(null);
  const [context, setContext] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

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

  const genDocs = getGenerateDocumentsForVisa(caseData.visaType);
  const selectedDocType = genDocs.find((d) => d.id === selectedDocTypeId) ?? null;
  const selectedCaseDoc = caseData.documents.find((d) => d.typeId === selectedDocTypeId) ?? null;

  const handleGenerate = async () => {
    if (!selectedDocTypeId || !selectedCaseDoc) return;
    setIsGenerating(true);
    const content = await runMockAiGenerate(selectedDocTypeId, context);
    setAiContent(caseData.id, selectedCaseDoc.id, content);
    setIsGenerating(false);
  };

  const handleContentEdit = (content: string) => {
    if (selectedCaseDoc) {
      setAiContent(caseData.id, selectedCaseDoc.id, content);
    }
  };

  const allGenerated = genDocs.every((d) => {
    const cd = caseData.documents.find((cd) => cd.typeId === d.id);
    return cd?.aiContent;
  });

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-2 text-sm text-black/40">
          케이스 · {caseData.foreignerName} · {caseData.visaType}
        </div>
        <h1 className="text-2xl font-bold mb-6">AI 문서 생성</h1>
        {/* Step indicator now in workspace */}

        {genDocs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-black/10 bg-white/50 py-20 text-center">
            <p className="text-black/40 text-sm">이 비자 유형에는 AI 생성 문서가 없습니다</p>
            <button
              onClick={() => router.push(`/cases/${id}/output`)}
              className="mt-4 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
            >
              최종 출력으로 →
            </button>
          </div>
        ) : (
          <>
            <SplitScreen
              left={
                <div className="space-y-6">
                  <GenerateDocSelector
                    documents={genDocs}
                    caseDocuments={caseData.documents}
                    selectedId={selectedDocTypeId}
                    onSelect={setSelectedDocTypeId}
                  />
                  {selectedDocType && (
                    <div className="border-t border-black/5 pt-4">
                      <ContextInputArea
                        value={context}
                        onChange={setContext}
                        onGenerate={handleGenerate}
                        isGenerating={isGenerating}
                        docLabel={selectedDocType.label}
                      />
                    </div>
                  )}
                </div>
              }
              right={
                <AiDocumentPreview
                  content={selectedCaseDoc?.aiContent ?? ''}
                  onChange={handleContentEdit}
                  docLabel={selectedDocType?.label ?? '문서'}
                />
              }
            />

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => router.push(`/cases/${id}/ocr`)}
                className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-white"
              >
                ← 서류 업로드
              </button>
              <button
                onClick={() => router.push(`/cases/${id}/output`)}
                disabled={!allGenerated}
                className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed"
              >
                최종 출력으로 →
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
