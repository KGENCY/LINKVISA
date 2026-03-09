import AppHeader from "@/shared/AppHeader";
import PageHeadline from "@/shared/PageHeadline";
import RequestLinkCard from "@/app/_components/request/RequestLinkCard";

export default function RequestLinkPage() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <PageHeadline
          title={"서류 요청은\n링크 하나로 끝납니다"}
          subtitle="링크를 보내면 외국인 또는 회사가 직접 서류를 업로드합니다. 업로드된 파일은 케이스에 자동으로 연결됩니다."
        />

        <div className="space-y-4">
          <RequestLinkCard
            title="외국인 서류 요청"
            description="외국인에게 링크를 보내 서류를 직접 업로드받습니다"
            buttonLabel="외국인 링크 생성"
            mockUrl="https://link.visa/upload/fg-a1b2c3"
          />
          <RequestLinkCard
            title="회사 서류 요청"
            description="회사 담당자에게 링크를 보내 서류를 직접 업로드받습니다"
            buttonLabel="회사 링크 생성"
            mockUrl="https://link.visa/upload/co-x9y8z7"
          />
        </div>
      </main>
    </div>
  );
}
