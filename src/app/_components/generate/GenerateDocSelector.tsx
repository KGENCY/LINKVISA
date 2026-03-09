'use client';

import type { DocumentTypeDef, CaseDocument } from '@/types/case';

interface GenerateDocSelectorProps {
  documents: DocumentTypeDef[];
  caseDocuments: CaseDocument[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function GenerateDocSelector({ documents, caseDocuments, selectedId, onSelect }: GenerateDocSelectorProps) {
  return (
    <div className="space-y-1.5">
      <h3 className="text-xs font-semibold text-black/40 uppercase tracking-wider mb-3">AI 생성 문서 목록</h3>
      {documents.map((doc) => {
        const caseDoc = caseDocuments.find((cd) => cd.typeId === doc.id);
        const hasContent = !!caseDoc?.aiContent;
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
            <span className={`text-base ${hasContent ? 'text-green-600' : 'text-black/30'}`}>
              {hasContent ? '✓' : '○'}
            </span>
            <span className={isSelected ? 'text-primary-dark' : 'text-black/70'}>{doc.label}</span>
          </button>
        );
      })}
    </div>
  );
}
