import AppHeader from "@/components/AppHeader";
import PageHeadline from "@/components/PageHeadline";
import DocumentPreview from "./_components/DocumentPreview";
import AutoFilledForm from "./_components/AutoFilledForm";

export default function OcrPage() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <PageHeadline
          title={"파일을 넣으면\n공문서가 자동으로 작성됩니다"}
        />

        <div className="overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm">
          <div className="grid md:grid-cols-2">
            <DocumentPreview />
            <AutoFilledForm />
          </div>
        </div>
      </main>
    </div>
  );
}
