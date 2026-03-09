import type { CaseDocument, DocumentTypeDef } from '@/types/case';
import OutputDocumentCard from './OutputDocumentCard';

interface DocumentGroupSectionProps {
  title: string;
  documents: { caseDoc: CaseDocument; docType: DocumentTypeDef }[];
}

export default function DocumentGroupSection({ title, documents }: DocumentGroupSectionProps) {
  if (documents.length === 0) return null;

  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-black/50">{title}</h3>
      <div className="space-y-2">
        {documents.map(({ caseDoc, docType }) => (
          <OutputDocumentCard key={caseDoc.id} caseDoc={caseDoc} docType={docType} />
        ))}
      </div>
    </div>
  );
}
