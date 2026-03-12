'use client';

import { use } from 'react';
import { useCaseStore } from '@/store/case-store';
import StudentSubmitForm from './_components/StudentSubmitForm';

export default function StudentSubmitPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const caseData = useCaseStore((s) => s.getCaseByToken(token));

  if (!caseData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA]">
        <div className="text-center px-6">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-black/5">
            <svg className="h-8 w-8 text-black/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-black/70 mb-2">유효하지 않은 링크입니다</h1>
          <p className="text-base text-black/40">링크를 다시 확인해 주세요</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <StudentSubmitForm caseData={caseData} token={token} />
    </div>
  );
}
