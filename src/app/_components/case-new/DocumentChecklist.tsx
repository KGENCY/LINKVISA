import Link from "next/link";

interface DocumentChecklistProps {
  visaCode: string;
  docs: string[];
}

export default function DocumentChecklist({ visaCode, docs }: DocumentChecklistProps) {
  return (
    <div className="mt-8 rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-base font-semibold">
        {visaCode} 필요 서류 목록
      </h2>
      <div className="space-y-2">
        {docs.map((doc) => (
          <div
            key={doc}
            className="flex items-center gap-3 rounded-lg bg-background p-3"
          >
            <div className="h-5 w-5 rounded border-2 border-primary-soft" />
            <span className="text-sm">{doc}</span>
          </div>
        ))}
      </div>
      <Link
        href="/cases/1"
        className="mt-6 inline-flex rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
      >
        케이스 생성
      </Link>
    </div>
  );
}
