import DocumentCard from "./DocumentCard";
import type { CaseDocument } from "@/app/cases/[id]/_data/mockDocuments";

interface DocumentColumnProps {
  title: string;
  docs: CaseDocument[];
  addLabel: string;
}

export default function DocumentColumn({ title, docs, addLabel }: DocumentColumnProps) {
  return (
    <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      <div className="space-y-3">
        {docs.map((doc) => (
          <DocumentCard key={doc.name} doc={doc} />
        ))}
      </div>
      <button className="mt-4 text-sm font-medium text-primary hover:text-primary-dark">
        {addLabel}
      </button>
    </div>
  );
}
