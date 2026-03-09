'use client';

interface DownloadAllButtonProps {
  disabled: boolean;
}

export default function DownloadAllButton({ disabled }: DownloadAllButtonProps) {
  return (
    <button
      disabled={disabled}
      onClick={() => alert('전체 다운로드 기능은 백엔드 연동 후 지원됩니다.')}
      className="w-full rounded-lg bg-primary px-6 py-3.5 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      전체 서류 다운로드 (ZIP)
    </button>
  );
}
