import AppHeader from "@/shared/AppHeader";
import PageHeadline from "@/shared/PageHeadline";
import DocumentColumn from "@/app/_components/case-detail/DocumentColumn";
import CaseActions from "@/app/_components/case-detail/CaseActions";
import { foreignerDocs, companyDocs } from "./_data/mockDocuments";

export default async function CaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-2 text-sm text-black/40">
          케이스 #{id} · Nguyen Van A · E-7
        </div>
        <PageHeadline
          title={"외국인 서류 / 회사 서류\n여기서 한 번에 받으세요"}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <DocumentColumn
            title="외국인 서류"
            docs={foreignerDocs}
            addLabel="+ 선택서류 추가"
          />
          <DocumentColumn
            title="회사 서류"
            docs={companyDocs}
            addLabel="+ 커스텀 서류 추가"
          />
        </div>

        <CaseActions caseId={id} />
      </main>
    </div>
  );
}
