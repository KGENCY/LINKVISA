import ChevronRightIcon from "@/components/icons/ChevronRightIcon";

const steps = [
  { label: "업로드", active: false },
  { label: "OCR", active: false },
  { label: "필드 매핑", active: false },
  { label: "자동 작성", active: true },
];

export default function FlowIndicator() {
  return (
    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-black/30">
      {steps.map((step, i) => (
        <span key={step.label} className="flex items-center gap-2">
          <span
            className={`rounded px-2 py-0.5 font-medium ${
              step.active
                ? "bg-primary text-white"
                : "bg-primary-light text-primary-dark"
            }`}
          >
            {step.label}
          </span>
          {i < steps.length - 1 && <ChevronRightIcon className="h-3 w-3" />}
        </span>
      ))}
    </div>
  );
}
