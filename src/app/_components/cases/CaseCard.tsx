import Link from "next/link";
import ChevronRightIcon from "@/shared/icons/ChevronRightIcon";
import type { Case } from "@/app/cases/_data/mockCases";

const statusStyle: Record<Case["status"], string> = {
  "완료": "bg-primary text-white",
  "진행 중": "bg-primary-light text-primary-dark",
  "서류 대기": "bg-black/5 text-black/40",
};

export default function CaseCard({ c }: { c: Case }) {
  return (
    <Link
      href={`/cases/${c.id}`}
      className="flex items-center justify-between rounded-xl border border-black/5 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary-dark">
          {c.name[0]}
        </div>
        <div>
          <div className="text-base font-semibold">{c.name}</div>
          <div className="text-sm text-black/40">{c.visa}</div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-sm text-black/40">서류</div>
          <div className="text-sm font-medium">{c.docs}</div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle[c.status]}`}>
          {c.status}
        </span>
        <ChevronRightIcon />
      </div>
    </Link>
  );
}
