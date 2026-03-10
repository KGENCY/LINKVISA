'use client';

import ModalOverlay from '../shared/ModalOverlay';
import { useCaseStore } from '@/store/case-store';
import NewCaseForm from './NewCaseForm';

export default function NewCaseModal() {
  const isOpen = useCaseStore((s) => s.isNewCaseModalOpen);
  const closeModal = useCaseStore((s) => s.closeNewCaseModal);

  return (
    <ModalOverlay isOpen={isOpen} onClose={closeModal} title="새 케이스 만들기">
      <NewCaseForm />
    </ModalOverlay>
  );
}
