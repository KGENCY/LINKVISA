import type { Case } from '@/types/case';

interface CaseSummaryHeaderProps {
  caseData: Case;
  totalDocs: number;
  completeDocs: number;
}

export default function CaseSummaryHeader({ caseData, totalDocs, completeDocs }: CaseSummaryHeaderProps) {
  const progress = totalDocs > 0 ? Math.round((completeDocs / totalDocs) * 100) : 0;

  return (
    <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-lg font-bold text-primary-dark">
            {caseData.foreignerName[0]}
          </div>
          <div>
            <h2 className="text-lg font-bold">{caseData.foreignerName}</h2>
            <p className="text-sm text-black/40">{caseData.companyName} · {caseData.visaType}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{progress}%</div>
          <div className="text-xs text-black/40">{completeDocs}/{totalDocs} 서류 완료</div>
        </div>
      </div>
      <div className="h-2 rounded-full bg-black/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
