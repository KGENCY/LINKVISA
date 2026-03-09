type Status = "업로드 전" | "OCR 처리 중" | "완료";

const statusStyles: Record<Status, string> = {
  "업로드 전": "bg-black/5 text-black/40",
  "OCR 처리 중": "bg-primary-light text-primary-dark",
  "완료": "bg-primary text-white",
};

interface StatusBadgeProps {
  status: Status;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status === "OCR 처리 중" && (
        <span className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-primary-dark" />
      )}
      {status}
    </span>
  );
}
