'use client';

import { useState, useEffect } from 'react';
import type { CaseDocument } from '@/types/case';

/**
 * 공문서 양식에 OCR 데이터가 채워지는 것을 시각적으로 보여주는 컴포넌트
 * 사증발급인정서 스타일의 폼 UI
 */

interface FormField {
  label: string;
  key: string;
  colSpan?: number;
}

interface FormSection {
  title: string;
  fields: FormField[];
}

// 각 서류 타입별 공문서 양식 정의
const formTemplates: Record<string, { title: string; subtitle?: string; sections: FormSection[] }> = {
  passport: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '신청인 인적사항',
        fields: [
          { label: '성 명 (영문)', key: '성명(영문)', colSpan: 2 },
          { label: '성 별', key: '성별' },
          { label: '생년월일', key: '생년월일' },
          { label: '국 적', key: '국적' },
          { label: '여권번호', key: '여권번호' },
          { label: '여권만료일', key: '여권만료일' },
        ],
      },
    ],
  },
  resume: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '학력 및 경력사항',
        fields: [
          { label: '성 명', key: '성명', colSpan: 2 },
          { label: '최종학력', key: '학력', colSpan: 2 },
          { label: '경력사항', key: '경력사항', colSpan: 2 },
          { label: '자격증', key: '자격증' },
          { label: '기술스택', key: '기술스택' },
        ],
      },
    ],
  },
  degree_cert: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '학위 정보',
        fields: [
          { label: '성 명', key: '성명', colSpan: 2 },
          { label: '학교명', key: '학교명', colSpan: 2 },
          { label: '학 위', key: '학위' },
          { label: '전 공', key: '전공' },
          { label: '졸업일자', key: '졸업일자', colSpan: 2 },
        ],
      },
    ],
  },
  business_reg: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '초청 단체(기업) 정보',
        fields: [
          { label: '상 호', key: '상호', colSpan: 2 },
          { label: '대표자', key: '대표자' },
          { label: '사업자등록번호', key: '사업자등록번호' },
          { label: '소재지', key: '사업장소재지', colSpan: 2 },
          { label: '업 태', key: '업태' },
          { label: '종 목', key: '종목' },
        ],
      },
    ],
  },
  employment_contract: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '고용 계약 정보',
        fields: [
          { label: '근로자명', key: '근로자명', colSpan: 2 },
          { label: '직 위', key: '직위' },
          { label: '계약기간', key: '계약기간' },
          { label: '급 여', key: '급여' },
          { label: '근무지', key: '근무지' },
        ],
      },
    ],
  },
  marriage_cert: {
    title: '사증발급인정 신청서',
    subtitle: 'APPLICATION FOR CONFIRMATION OF VISA ISSUANCE',
    sections: [
      {
        title: '혼인관계 정보',
        fields: [
          { label: '성 명', key: '성명', colSpan: 2 },
          { label: '배우자 성명', key: '배우자성명', colSpan: 2 },
          { label: '혼인일자', key: '혼인일자' },
          { label: '등록기준지', key: '등록기준지' },
        ],
      },
    ],
  },
};

function FilledValue({
  value,
  animate,
}: {
  value: string | undefined;
  animate: boolean;
}) {
  const [show, setShow] = useState(!animate);

  useEffect(() => {
    if (animate && value) {
      const timer = setTimeout(() => setShow(true), 200 + Math.random() * 600);
      return () => clearTimeout(timer);
    }
  }, [animate, value]);

  if (!value) {
    return <span className="text-black/15 text-sm">_______________</span>;
  }

  if (!show) {
    return (
      <span className="inline-block h-4 w-24 animate-pulse rounded bg-primary/10" />
    );
  }

  return (
    <span className="text-sm font-semibold text-primary-dark bg-primary/8 px-1.5 py-0.5 rounded transition-all duration-500">
      {value}
    </span>
  );
}

export default function OfficialFormPreview({
  documentTypeId,
  caseDoc,
  isProcessing,
}: {
  documentTypeId: string;
  caseDoc: CaseDocument;
  isProcessing: boolean;
}) {
  const template = formTemplates[documentTypeId];
  const ocrData = caseDoc.ocrResult;
  const [animateFields, setAnimateFields] = useState(false);

  // Trigger animation when OCR data arrives
  useEffect(() => {
    if (ocrData && !animateFields) {
      setAnimateFields(true);
    }
  }, [ocrData, animateFields]);

  if (!template) return null;

  return (
    <div className="rounded-xl border border-black/8 bg-white shadow-sm overflow-hidden">
      {/* Form header - looks like official document */}
      <div className="bg-gradient-to-b from-[#f8f6f0] to-white px-6 pt-6 pb-4 text-center border-b border-black/5">
        <div className="mb-1 text-xs text-black/30 tracking-widest">대한민국 법무부</div>
        <h3 className="text-base font-bold text-black/80 tracking-wider">{template.title}</h3>
        {template.subtitle && (
          <div className="text-[10px] text-black/25 mt-0.5 tracking-wide">{template.subtitle}</div>
        )}
        {/* Processing overlay */}
        {isProcessing && (
          <div className="mt-3 flex items-center justify-center gap-2">
            <div className="flex gap-1">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-xs font-medium text-primary">서류에서 정보를 읽고 있습니다...</span>
          </div>
        )}
      </div>

      {/* Form body - table-like structure */}
      <div className="p-5">
        {template.sections.map((section) => (
          <div key={section.title} className="mb-4 last:mb-0">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-black/8" />
              <span className="text-xs font-bold text-black/40 tracking-wider">{section.title}</span>
              <div className="h-px flex-1 bg-black/8" />
            </div>

            <div className="grid grid-cols-2 gap-px bg-black/5 rounded-lg overflow-hidden border border-black/5">
              {section.fields.map((field) => (
                <div
                  key={field.key}
                  className={`bg-white p-3 ${field.colSpan === 2 ? 'col-span-2' : ''}`}
                >
                  <div className="text-[11px] text-black/35 mb-1 font-medium">{field.label}</div>
                  <FilledValue
                    value={ocrData?.[field.key]}
                    animate={animateFields}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Empty state when no OCR yet */}
        {!ocrData && !isProcessing && (
          <div className="text-center py-6 text-sm text-black/20">
            OCR 처리를 기다리고 있습니다
          </div>
        )}
      </div>

      {/* Stamp-like completion indicator */}
      {ocrData && !isProcessing && (
        <div className="px-6 pb-5 flex justify-end">
          <div className="flex items-center gap-1.5 rounded-full bg-green-50 border border-green-100 px-3 py-1.5">
            <svg className="h-3.5 w-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-xs font-semibold text-green-600">자동 작성 완료</span>
          </div>
        </div>
      )}
    </div>
  );
}
