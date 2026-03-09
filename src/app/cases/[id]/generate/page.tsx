import AppHeader from "@/shared/AppHeader";
import PageHeadline from "@/shared/PageHeadline";
import ReadyDocumentList from "@/app/_components/generate/ReadyDocumentList";
import GenerateAction from "@/app/_components/generate/GenerateAction";
import GeneratedFileList from "@/app/_components/generate/GeneratedFileList";

export default function GeneratePage() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <PageHeadline
          title={"모든 서류가 준비되면\n바로 공문서를 생성하세요"}
        />

        <ReadyDocumentList />
        <GenerateAction />
        <GeneratedFileList />
      </main>
    </div>
  );
}
