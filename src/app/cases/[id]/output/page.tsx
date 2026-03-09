'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '@/shared/AppHeader';
// StepIndicator moved to workspace
import CaseSummaryHeader from '@/app/_components/output/CaseSummaryHeader';
import DocumentGroupSection from '@/app/_components/output/DocumentGroupSection';
import DownloadAllButton from '@/app/_components/output/DownloadAllButton';
import { useCaseStore } from '@/store/case-store';
import { documentRegistry } from '@/lib/document-registry';

export default function OutputPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const caseData = useCaseStore((s) => s.getCase(id));

  if (!caseData) {
    return (
      <div className="min-h-screen">
        <AppHeader />
        <main className="mx-auto max-w-4xl px-6 py-10">
          <p className="text-black/40">케이스를 찾을 수 없습니다.</p>
        </main>
      </div>
    );
  }

  const docsWithType = caseData.documents.map((cd) => ({
    caseDoc: cd,
    docType: documentRegistry.find((d) => d.id === cd.typeId)!,
  })).filter((d) => d.docType);

  const foreignerDocs = docsWithType.filter((d) => d.docType.category === 'foreigner');
  const companyDocs = docsWithType.filter((d) => d.docType.category === 'company');
  const generatedDocs = docsWithType.filter((d) => d.docType.category === 'generated');

  const completeDocs = caseData.documents.filter(
    (d) => d.status === 'complete' || d.status === 'ocr-complete' || d.file || d.aiContent
  ).length;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-2 text-sm text-black/40">
          케이스 · {caseData.foreignerName} · {caseData.visaType}
        </div>
        <h1 className="text-2xl font-bold mb-6">최종 출력</h1>
        {/* Step indicator now in workspace */}

        <CaseSummaryHeader
          caseData={caseData}
          totalDocs={caseData.documents.length}
          completeDocs={completeDocs}
        />

        <DocumentGroupSection title="외국인 서류" documents={foreignerDocs} />
        <DocumentGroupSection title="회사 서류" documents={companyDocs} />
        <DocumentGroupSection title="AI 생성 문서" documents={generatedDocs} />

        <div className="mt-6">
          <DownloadAllButton disabled={completeDocs < caseData.documents.length} />
        </div>

        <div className="mt-4 flex justify-between">
          <button
            onClick={() => router.push(`/cases/${id}/generate`)}
            className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-white"
          >
            ← AI 문서 생성
          </button>
          <button
            onClick={() => router.push('/cases')}
            className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/60 hover:bg-white"
          >
            케이스 목록으로
          </button>
        </div>
      </main>
    </div>
  );
}
