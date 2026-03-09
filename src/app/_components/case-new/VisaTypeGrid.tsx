import type { VisaType } from "@/app/cases/new/_data/visaTypes";

interface VisaTypeGridProps {
  visaTypes: VisaType[];
  selected: string | null;
  onSelect: (code: string) => void;
}

export default function VisaTypeGrid({ visaTypes, selected, onSelect }: VisaTypeGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {visaTypes.map((v) => (
        <button
          key={v.code}
          onClick={() => onSelect(v.code)}
          className={`rounded-xl border p-4 text-left transition-all ${
            selected === v.code
              ? "border-primary bg-primary-light/30 shadow-sm"
              : "border-black/5 bg-white hover:border-primary-soft"
          }`}
        >
          <div className="text-lg font-bold text-primary">{v.code}</div>
          <div className="mt-1 text-sm font-medium">{v.label}</div>
          <div className="text-xs text-black/40">{v.desc}</div>
        </button>
      ))}
    </div>
  );
}
