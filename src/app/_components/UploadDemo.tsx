import UploadCloudIcon from "@/components/icons/UploadCloudIcon";

const flowSteps = [
  { step: "1", label: "서류 업로드", desc: "파일을 드래그하거나 선택" },
  { step: "2", label: "OCR 자동 인식", desc: "텍스트와 정보를 자동 추출" },
  { step: "3", label: "공문서 자동 작성", desc: "입력 없이 서식이 완성됩니다" },
];

export default function UploadDemo() {
  return (
    <div className="p-8">
      <div className="mb-4 text-xs font-medium text-black/40 uppercase tracking-wider">
        서류 업로드
      </div>
      <div className="rounded-lg border-2 border-dashed border-primary-soft bg-primary-light/20 p-12 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
          <UploadCloudIcon />
        </div>
        <p className="text-sm font-medium text-black/70">
          여권, 재직증명서 등 파일을 놓으세요
        </p>
        <p className="mt-1 text-xs text-black/40">PDF, JPG, PNG 지원</p>
      </div>

      <div className="mt-6 space-y-3">
        {flowSteps.map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              {item.step}
            </div>
            <div>
              <div className="text-sm font-medium">{item.label}</div>
              <div className="text-xs text-black/40">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
