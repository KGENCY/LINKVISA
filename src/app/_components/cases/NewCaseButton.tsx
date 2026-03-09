'use client';

import { useCaseStore } from '@/store/case-store';

export default function NewCaseButton() {
  const openModal = useCaseStore((s) => s.openNewCaseModal);

  return (
    <button
      onClick={openModal}
      className="shrink-0 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
    >
      + 새 케이스 만들기
    </button>
  );
}
