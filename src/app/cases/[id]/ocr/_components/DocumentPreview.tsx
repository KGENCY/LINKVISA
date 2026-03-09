export default function DocumentPreview() {
  return (
    <div className="border-r border-black/5 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-black/60">업로드된 서류</h2>
        <span className="text-xs text-black/40">여권 사본</span>
      </div>
      <div className="flex aspect-[3/4] items-center justify-center rounded-lg border border-black/10 bg-background">
        <div className="p-8 text-center">
          <div className="mx-auto mb-6 w-48 rounded-lg border border-black/10 bg-white p-4">
            <div className="mb-3 text-center text-[10px] font-bold text-black/30 uppercase">
              PASSPORT
            </div>
            <div className="mb-2 mx-auto h-16 w-14 rounded bg-primary-light/50" />
            <div className="space-y-1.5">
              <div className="h-2 rounded bg-black/10" />
              <div className="h-2 w-3/4 rounded bg-black/10" />
              <div className="h-2 w-1/2 rounded bg-black/10" />
            </div>
          </div>
          <p className="text-xs text-black/30">문서 미리보기</p>
        </div>
      </div>
    </div>
  );
}
