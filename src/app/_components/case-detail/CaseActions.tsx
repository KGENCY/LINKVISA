import Link from "next/link";

export default function CaseActions({ caseId }: { caseId: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link
        href={`/cases/${caseId}/ocr`}
        className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/70 hover:bg-white"
      >
        서류 업로드 & OCR
      </Link>
      <Link
        href={`/cases/${caseId}/generate`}
        className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/70 hover:bg-white"
      >
        AI 문서 생성
      </Link>
      <Link
        href={`/cases/${caseId}/output`}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
      >
        최종 출력
      </Link>
    </div>
  );
}
