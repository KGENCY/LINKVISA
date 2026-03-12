'use client';

import { useState } from 'react';
import { resolveDocsWithType } from '@/lib/document-registry';
import type { Case, CaseDocument, DocumentTypeDef } from '@/types/case';
import GeneratedDocCard from './GeneratedDocCard';
import DocumentEditModal from './DocumentEditModal';
import UploadedDocCard from './UploadedDocCard';

interface OutputStepProps {
  caseData: Case;
  onPrev: () => void;
}

const EXAMPLE_GENERATED: { docType: DocumentTypeDef; caseDoc: CaseDocument } = {
  docType: {
    id: 'unified_application',
    label: '통합신청서',
    category: 'generated',
    source: 'form-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  caseDoc: {
    id: 'example-unified',
    typeId: 'unified_application',
    status: 'complete',
    ocrResult: {
      '신청종류': '사증발급인정(E-7)',
      '성명(영문)': 'NGUYEN VAN A',
      '성별': '남',
      '생년월일': '1990-05-12',
      '국적': '베트남',
      '여권번호': 'C1234567',
      '여권만료일': '2028-03-15',
      '체류자격': 'E-7(특정활동)',
      '체류기간': '2년',
      '입국예정일': '2024-04-01',
      '입국목적': '취업(소프트웨어 개발)',
      '체류예정지': '서울특별시 강남구 테헤란로 123',
      '초청기관명': '(주)링크비자',
      '사업자등록번호': '123-45-67890',
      '대표자': '김대표',
      '소재지': '서울특별시 강남구 테헤란로 123',
      '업종': '소프트웨어 개발',
      '연락처': '02-1234-5678',
      '직위': '소프트웨어 엔지니어',
      '급여': '월 4,000,000원',
    },
  },
};

export default function OutputStep({ caseData, onPrev }: OutputStepProps) {
  const docsWithType = resolveDocsWithType(caseData);

  const realGeneratedDocs = docsWithType.filter(
    (d) => d.docType.source === 'form-generate' || d.docType.source === 'ai-generate'
  );
  const generatedDocs =
    realGeneratedDocs.length > 0 ? realGeneratedDocs : [EXAMPLE_GENERATED];
  const uploadedDocs = docsWithType.filter(
    (d) => d.docType.source === 'upload' || d.docType.source === 'ocr'
  );

  const [activeTab, setActiveTab] = useState<'generated' | 'uploaded'>('generated');
  const [editDoc, setEditDoc] = useState<{
    docType: DocumentTypeDef;
    caseDoc: CaseDocument;
  } | null>(null);

  return (
    <div>
      {/* 헤더 */}
      <div className="mb-8 flex items-center gap-3">
        <h2 className="text-2xl font-bold text-black/85">공문서 완성</h2>
        <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-600">
          {generatedDocs.length}건 작성 완료
        </span>
      </div>

      {/* 탭 */}
      <div className="mb-6 flex rounded-2xl bg-black/[0.03] p-1">
        <button
          onClick={() => setActiveTab('generated')}
          className={`flex-1 rounded-xl px-5 py-3 text-[15px] font-semibold transition-all ${
            activeTab === 'generated'
              ? 'bg-white text-black/85 shadow-sm'
              : 'text-black/40 hover:text-black/60'
          }`}
        >
          작성된 서류
          <span
            className={`ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
              activeTab === 'generated'
                ? 'bg-primary/10 text-primary'
                : 'bg-black/5 text-black/30'
            }`}
          >
            {generatedDocs.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('uploaded')}
          className={`flex-1 rounded-xl px-5 py-3 text-[15px] font-semibold transition-all ${
            activeTab === 'uploaded'
              ? 'bg-white text-black/85 shadow-sm'
              : 'text-black/40 hover:text-black/60'
          }`}
        >
          제출 서류
          <span
            className={`ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
              activeTab === 'uploaded'
                ? 'bg-primary/10 text-primary'
                : 'bg-black/5 text-black/30'
            }`}
          >
            {uploadedDocs.length}
          </span>
        </button>
      </div>

      {/* 작성된 서류 탭 */}
      {activeTab === 'generated' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {generatedDocs.map(({ caseDoc, docType }, i) => (
            <GeneratedDocCard
              key={caseDoc.id}
              docType={docType}
              caseDoc={caseDoc}
              index={i}
              onInspect={() => setEditDoc({ docType, caseDoc })}
            />
          ))}
        </div>
      )}

      {/* 제출 서류 탭 */}
      {activeTab === 'uploaded' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {uploadedDocs.map(({ caseDoc, docType }, i) => (
            <UploadedDocCard
              key={caseDoc.id}
              docType={docType}
              caseDoc={caseDoc}
              index={i}
            />
          ))}
        </div>
      )}

      {/* 하단 액션 바 */}
      <div className="mt-10 flex items-center justify-between">
        <button
          onClick={onPrev}
          className="rounded-xl border border-black/10 px-6 py-3 text-sm font-medium text-black/50 hover:bg-black/[0.03]"
        >
          ← 추가 정보 입력
        </button>
        <button className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark">
          전체 다운로드 (ZIP)
        </button>
      </div>

      {/* 수정/확인 모달 */}
      <DocumentEditModal
        isOpen={!!editDoc}
        onClose={() => setEditDoc(null)}
        docType={editDoc?.docType ?? null}
        caseDoc={editDoc?.caseDoc ?? null}
        caseId={caseData.id}
      />
    </div>
  );
}
