const generatedFiles = [
  "통합신청서_NguyenVanA_E7.pdf",
  "고용계약서_사본.pdf",
  "사업자등록증_사본.pdf",
];

export default function GeneratedFileList() {
  return (
    <div className="mt-6 rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-base font-semibold">생성된 공문서</h3>
      <div className="space-y-3">
        {generatedFiles.map((file) => (
          <div
            key={file}
            className="flex items-center justify-between rounded-lg border border-black/5 bg-background p-4"
          >
            <span className="text-sm font-medium">{file}</span>
            <div className="flex gap-2">
              <button className="rounded-lg border border-primary/20 px-4 py-1.5 text-xs font-medium text-primary hover:bg-primary-light/30">
                PDF 다운로드
              </button>
              <button className="rounded-lg bg-primary px-4 py-1.5 text-xs font-medium text-white hover:bg-primary-dark">
                바로 인쇄
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
