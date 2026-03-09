'use client';

import type { DocumentTypeDef } from '@/types/case';
import type { CaseDocument } from '@/types/case';

interface DocumentTypeSelectorProps {
  documents: DocumentTypeDef[];
  caseDocuments: CaseDocument[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const statusIcon: Record<string, string> = {
  pending: '○',
  uploaded: '◐',
  'ocr-processing': '⟳',
  'ocr-complete': '●',
  complete: '✓',
  error: '✗',
};

const statusColor: Record<string, string> = {
  pending: 'text-black/30',
  uploaded: 'text-primary-soft',
  'ocr-processing': 'text-primary animate-spin',
  'ocr-complete': 'text-primary',
  complete: 'text-green-600',
  error: 'text-red-500',
};

export default function DocumentTypeSelector({ documents, caseDocuments, selectedId, onSelect }: DocumentTypeSelectorProps) {
  return (
    <div className="space-y-1.5">
      <h3 className="text-xs font-semibold text-black/40 uppercase tracking-wider mb-3">필요 서류 목록</h3>
      {documents.map((doc) => {
        const caseDoc = caseDocuments.find((cd) => cd.typeId === doc.id);
        const status = caseDoc?.status ?? 'pending';
        const isSelected = selectedId === doc.id;

        return (
          <button
            key={doc.id}
            onClick={() => onSelect(doc.id)}
            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
              isSelected
                ? 'bg-primary-light/50 border border-primary/30 font-medium'
                : 'hover:bg-black/3 border border-transparent'
            }`}
          >
            <span className={`text-base ${statusColor[status]}`}>{statusIcon[status]}</span>
            <span className={isSelected ? 'text-primary-dark' : 'text-black/70'}>{doc.label}</span>
            <span className="ml-auto text-xs text-black/30">
              {doc.category === 'foreigner' ? '외국인' : '회사'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
