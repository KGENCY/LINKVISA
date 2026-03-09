import DocumentIcon from "@/shared/icons/DocumentIcon";
import StatusBadge from "@/shared/StatusBadge";
import type { CaseDocument } from "@/app/cases/[id]/_data/mockDocuments";

export default function DocumentCard({ doc }: { doc: CaseDocument }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-black/5 bg-background p-4">
      <div className="flex items-center gap-3">
        <DocumentIcon />
        <span className="text-sm font-medium">{doc.name}</span>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={doc.status} />
        {doc.status === "업로드 전" && (
          <button className="rounded-lg border border-primary/20 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary-light/30">
            업로드
          </button>
        )}
      </div>
    </div>
  );
}
