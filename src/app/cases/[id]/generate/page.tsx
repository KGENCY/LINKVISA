import AppHeader from "@/components/AppHeader";
import PageHeadline from "@/components/PageHeadline";
import ReadyDocumentList from "./_components/ReadyDocumentList";
import GenerateAction from "./_components/GenerateAction";
import GeneratedFileList from "./_components/GeneratedFileList";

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
