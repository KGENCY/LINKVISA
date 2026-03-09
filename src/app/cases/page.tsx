'use client';

import AppHeader from './_components/shared/AppHeader';
import PageHeadline from './_components/dashboard/PageHeadline';
import CaseCard from './_components/dashboard/CaseCard';
import NewCaseButton from './_components/dashboard/NewCaseButton';
import NewCaseModal from './_components/dashboard/NewCaseModal';
import { useCaseStore } from '@/store/case-store';

export default function CaseListPage() {
  const cases = useCaseStore((s) => s.cases);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="flex items-start justify-between mb-8">
          <PageHeadline
            title={'외국인 1명 = 케이스 1개\n모든 서류와 진행상황을 한 곳에서 관리합니다'}
          />
          <NewCaseButton />
        </div>

        {cases.length === 0 ? (
          <div className="rounded-xl border border-dashed border-black/10 bg-white/50 py-20 text-center">
            <p className="text-black/40 text-sm mb-4">아직 케이스가 없습니다</p>
            <NewCaseButton />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {cases.map((c) => (
              <CaseCard key={c.id} caseData={c} />
            ))}
          </div>
        )}
      </main>
      <NewCaseModal />
    </div>
  );
}
