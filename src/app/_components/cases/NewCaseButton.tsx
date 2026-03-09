'use client';

import { useCaseStore } from '@/store/case-store';

export default function NewCaseButton() {
  const openModal = useCaseStore((s) => s.openNewCaseModal);

  return (
    <button
      onClick={openModal}
      className="shrink-0 rounded-xl bg-primary px-8 py-4 text-[17px] font-semibold text-white hover:bg-primary-dark transition-colors"
    >
      + 새 케이스 만들기
    </button>
  );
}
