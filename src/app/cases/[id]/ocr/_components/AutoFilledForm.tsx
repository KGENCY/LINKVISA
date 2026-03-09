import CheckIcon from "@/components/icons/CheckIcon";
import FlowIndicator from "./FlowIndicator";

const formFields = [
  { label: "성명(한글)", value: "", filled: false },
  { label: "성명(영문)", value: "NGUYEN VAN A", filled: true },
  { label: "성별", value: "남", filled: true },
  { label: "생년월일", value: "1990-05-12", filled: true },
  { label: "국적", value: "베트남", filled: true },
  { label: "여권번호", value: "C1234567", filled: true },
  { label: "여권만료일", value: "2028-03-15", filled: true },
  { label: "체류자격", value: "E-7", filled: true },
  { label: "신청사유", value: "", filled: false },
];

export default function AutoFilledForm() {
  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-black/60">자동 작성된 공문서</h2>
        <span className="rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary-dark">
          OCR 완료
        </span>
      </div>

      <div className="rounded-lg border border-black/10 bg-white p-5">
        <div className="mb-5 border-b border-black/5 pb-4 text-center">
          <div className="text-[10px] text-black/30">법무부</div>
          <div className="mt-0.5 text-sm font-bold">통합신청서</div>
        </div>

        <div className="space-y-3">
          {formFields.map((field) => (
            <div key={field.label} className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-xs text-black/40">
                {field.label}
              </span>
              <div
                className={`flex-1 rounded border px-2.5 py-1.5 text-sm ${
                  field.filled
                    ? "border-primary/20 bg-primary-light/20 font-medium text-primary-dark"
                    : "border-black/10 bg-background text-black/20"
                }`}
              >
                {field.value || "직접 입력"}
              </div>
              {field.filled && (
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
                  <CheckIcon />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <FlowIndicator />
    </div>
  );
}
