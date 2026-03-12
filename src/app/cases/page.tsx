'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from './_components/shared/AppHeader';
import PageHeadline from './_components/dashboard/PageHeadline';
import CaseCard from './_components/dashboard/CaseCard';
import NewCaseButton from './_components/dashboard/NewCaseButton';
import { useCaseStore } from '@/store/case-store';

export default function CaseListPage() {
  const cases = useCaseStore((s) => s.cases);
  const router = useRouter();

  // 케이스가 없으면 바로 새 케이스 만들기로 이동
  useEffect(() => {
    if (cases.length === 0) {
      router.replace('/cases/new');
    }
  }, [cases.length, router]);

  // 케이스가 없으면 리다이렉트 전까지 빈 화면 대신 로딩 표시
  if (cases.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-black/30">잠시만요...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8 flex items-start justify-between">
          <PageHeadline
            title={'외국인 1명 = 케이스 1개\n모든 서류와 진행상황을 한 곳에서 관리합니다'}
          />
          <NewCaseButton />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {cases.map((c) => (
            <CaseCard key={c.id} caseData={c} />
          ))}
        </div>
      </main>
    </div>
  );
}
