interface SplitScreenProps {
  left: React.ReactNode;
  right: React.ReactNode;
  leftWidth?: string;
}

export default function SplitScreen({ left, right, leftWidth = '1fr' }: SplitScreenProps) {
  return (
    <div
      className="grid min-h-[500px] overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm"
      style={{ gridTemplateColumns: `${leftWidth} 1fr` }}
    >
      <div className="border-r border-black/5 p-6 overflow-y-auto">{left}</div>
      <div className="p-6 overflow-y-auto">{right}</div>
    </div>
  );
}
