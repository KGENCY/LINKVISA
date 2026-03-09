import Link from "next/link";

export default function CaseActions({ caseId }: { caseId: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Link
        href={`/cases/${caseId}/request`}
        className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/70 hover:bg-white"
      >
        서류 요청 링크
      </Link>
      <Link
        href={`/cases/${caseId}/ocr`}
        className="rounded-lg border border-black/10 px-5 py-2.5 text-sm font-medium text-black/70 hover:bg-white"
      >
        OCR 자동작성
      </Link>
      <Link
        href={`/cases/${caseId}/generate`}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
      >
        공문서 생성
      </Link>
    </div>
  );
}
