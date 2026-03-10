'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AppHeader from './_components/shared/AppHeader';
import PageHeadline from './_components/dashboard/PageHeadline';
import CaseCard from './_components/dashboard/CaseCard';
import NewCaseButton from './_components/dashboard/NewCaseButton';
import NewCaseForm from './_components/dashboard/NewCaseForm';
import NewCaseModal from './_components/dashboard/NewCaseModal';
import { useCaseStore } from '@/store/case-store';

export default function CaseListPage() {
  const cases = useCaseStore((s) => s.cases);
  const searchParams = useSearchParams();
  const shouldShowNewCasePage = searchParams.get('newCase') === '1';

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        {shouldShowNewCasePage ? (
          <div className="mx-auto max-w-2xl">
            <PageHeadline
              title={'새 케이스 만들기\n외국인 정보와 신청 유형을 먼저 등록합니다'}
              subtitle="케이스를 만들면 바로 서류 업로드 단계로 이동합니다."
            />
            <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <NewCaseForm
                actions={
                  <Link
                    href="/cases"
                    className="block w-full rounded-lg border border-black/10 px-5 py-3 text-center text-sm font-medium text-black/60 transition-colors hover:bg-black/[0.02] hover:text-black"
                  >
                    케이스 목록으로 돌아가기
                  </Link>
                }
              />
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8 flex items-start justify-between">
              <PageHeadline
                title={'외국인 1명 = 케이스 1개\n모든 서류와 진행상황을 한 곳에서 관리합니다'}
              />
              <NewCaseButton />
            </div>

            {cases.length === 0 ? (
              <div className="rounded-xl border border-dashed border-black/10 bg-white/50 py-20 text-center">
                <p className="mb-4 text-sm text-black/40">아직 케이스가 없습니다</p>
                <NewCaseButton />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {cases.map((c) => (
                  <CaseCard key={c.id} caseData={c} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <NewCaseModal />
    </div>
  );
}
