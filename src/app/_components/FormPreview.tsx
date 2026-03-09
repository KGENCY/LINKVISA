const formFields = [
  { label: "성명", value: "NGUYEN VAN A" },
  { label: "생년월일", value: "1990-05-12" },
  { label: "국적", value: "베트남" },
  { label: "여권번호", value: "C1234567" },
  { label: "체류자격", value: "E-7" },
  { label: "근무처", value: "(주)한국기술" },
];

export default function FormPreview() {
  return (
    <div className="border-r border-black/5 p-8">
      <div className="mb-4 text-xs font-medium text-black/40 uppercase tracking-wider">
        자동 작성된 공문서
      </div>
      <div className="rounded-lg border border-black/10 bg-white p-6">
        <div className="mb-6 text-center">
          <div className="text-xs text-black/40">법무부</div>
          <div className="mt-1 text-sm font-bold">통합신청서</div>
        </div>
        <div className="space-y-3">
          {formFields.map((field) => (
            <div key={field.label} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-xs text-black/40">
                {field.label}
              </span>
              <span className="flex-1 rounded border-b border-primary-soft bg-primary-light/30 px-2 py-1 text-sm font-medium text-primary-dark">
                {field.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
