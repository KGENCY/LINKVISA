'use client';

import Link from 'next/link';

export default function NewCaseButton() {
  return (
    <Link
      href="/cases/new"
      className="shrink-0 rounded-xl bg-primary px-8 py-4 text-[17px] font-semibold text-white hover:bg-primary-dark transition-colors"
    >
      + 새 케이스 만들기
    </Link>
  );
}
