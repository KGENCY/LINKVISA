import Link from "next/link";
import AppHeader from "@/shared/AppHeader";
import PageHeadline from "@/shared/PageHeadline";
import CaseCard from "@/app/_components/cases/CaseCard";
import { mockCases } from "./_data/mockCases";

export default function CaseListPage() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="flex items-start justify-between">
          <PageHeadline
            title={"외국인 1명 = 케이스 1개\n모든 서류와 진행상황을 한 곳에서 관리합니다"}
          />
          <Link
            href="/cases/new"
            className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
          >
            + 새 케이스 만들기
          </Link>
        </div>

        <div className="space-y-3">
          {mockCases.map((c) => (
            <CaseCard key={c.id} c={c} />
          ))}
        </div>
      </main>
    </div>
  );
}
