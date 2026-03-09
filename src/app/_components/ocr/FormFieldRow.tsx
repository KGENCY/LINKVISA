interface FormFieldRowProps {
  label: string;
  value: string;
  isAutoFilled: boolean;
  onChange: (value: string) => void;
}

export default function FormFieldRow({ label, value, isAutoFilled, onChange }: FormFieldRowProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <label className="w-28 shrink-0 text-sm font-medium text-black/60">{label}</label>
      <div className="relative flex-1">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition-colors ${
            isAutoFilled
              ? 'border-primary/20 bg-primary-light/20 text-primary-dark focus:border-primary'
              : 'border-black/10 bg-white text-black/70 focus:border-primary'
          }`}
        />
        {isAutoFilled && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-primary font-medium">
            자동
          </span>
        )}
      </div>
    </div>
  );
}
