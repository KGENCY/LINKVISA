import DocumentIcon from "@/components/icons/DocumentIcon";
import CheckIcon from "@/components/icons/CheckIcon";

const readyDocs = [
  { name: "통합신청서" },
  { name: "고용계약서 사본" },
  { name: "사업자등록증 사본" },
];

export default function ReadyDocumentList() {
  return (
    <div className="space-y-3">
      {readyDocs.map((doc) => (
        <div
          key={doc.name}
          className="flex items-center justify-between rounded-xl border border-black/5 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light">
              <DocumentIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-sm font-semibold">{doc.name}</div>
              <div className="text-xs text-black/40">자동 작성 완료</div>
            </div>
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
            <CheckIcon className="h-3.5 w-3.5" />
          </div>
        </div>
      ))}
    </div>
  );
}
