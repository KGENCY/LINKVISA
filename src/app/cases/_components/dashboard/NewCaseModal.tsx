'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ModalOverlay from '../shared/ModalOverlay';
import { useCaseStore } from '@/store/case-store';
import { visaTypes } from '@/lib/document-registry';

export default function NewCaseModal() {
  const router = useRouter();
  const isOpen = useCaseStore((s) => s.isNewCaseModalOpen);
  const closeModal = useCaseStore((s) => s.closeNewCaseModal);
  const createCase = useCaseStore((s) => s.createCase);

  const [foreignerName, setForeignerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [visaType, setVisaType] = useState('');

  const canSubmit = foreignerName.trim() && companyName.trim() && visaType;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const id = createCase(foreignerName.trim(), companyName.trim(), visaType);
    setForeignerName('');
    setCompanyName('');
    setVisaType('');
    router.push(`/cases/${id}`);
  };

  return (
    <ModalOverlay isOpen={isOpen} onClose={closeModal} title="새 케이스 만들기">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-black/70">외국인 이름</label>
          <input
            type="text"
            value={foreignerName}
            onChange={(e) => setForeignerName(e.target.value)}
            placeholder="예: NGUYEN VAN A"
            className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-black/70">회사명</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="예: (주)링크비자"
            className="w-full rounded-lg border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-black/70">신청 유형 (비자)</label>
          <div className="grid grid-cols-2 gap-2">
            {visaTypes.map((v) => (
              <button
                key={v.code}
                type="button"
                onClick={() => setVisaType(v.code)}
                className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-colors ${
                  visaType === v.code
                    ? 'border-primary bg-primary-light/50 text-primary-dark font-medium'
                    : 'border-black/10 hover:border-black/20 text-black/70'
                }`}
              >
                <span className="font-semibold">{v.code}</span>
                <span className="ml-1.5 text-xs text-black/40">{v.label}</span>
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          케이스 생성 후 서류 업로드로 이동
        </button>
      </form>
    </ModalOverlay>
  );
}
