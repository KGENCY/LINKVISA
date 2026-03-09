'use client';

import { useState, useEffect, useRef } from 'react';
import type { CaseDocument } from '@/types/case';

/**
 * 공문서 양식에 OCR 데이터가 채워지는 것을 시각적으로 보여주는 컴포넌트
 * 사증발급인정서 스타일의 폼 UI + WOW 순차 채움 애니메이션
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
  // === E-7 신규 서류 4종 ===
  unified_application: {
    title: '통합신청서',
    subtitle: 'UNIFIED APPLICATION FORM',
    sections: [
      {
        title: '신청 종류',
        fields: [
          { label: '신청종류', key: '신청종류', colSpan: 2 },
          { label: '체류자격', key: '체류자격' },
          { label: '체류기간', key: '체류기간' },
        ],
      },
      {
        title: '인적사항',
        fields: [
          { label: '성 명 (영문)', key: '성명(영문)', colSpan: 2 },
          { label: '성 별', key: '성별' },
          { label: '생년월일', key: '생년월일' },
          { label: '국 적', key: '국적' },
          { label: '여권번호', key: '여권번호' },
          { label: '여권만료일', key: '여권만료일', colSpan: 2 },
        ],
      },
      {
        title: '초청기관(기업) 정보',
        fields: [
          { label: '초청기관명', key: '초청기관명', colSpan: 2 },
          { label: '사업자등록번호', key: '사업자등록번호' },
          { label: '대표자', key: '대표자' },
          { label: '소재지', key: '소재지', colSpan: 2 },
          { label: '업종', key: '업종' },
          { label: '연락처', key: '연락처' },
        ],
      },
      {
        title: '입국·체류 정보',
        fields: [
          { label: '입국예정일', key: '입국예정일' },
          { label: '입국목적', key: '입국목적' },
          { label: '체류예정지', key: '체류예정지', colSpan: 2 },
          { label: '직위', key: '직위' },
          { label: '급여', key: '급여' },
        ],
      },
    ],
  },
  occupation_report: {
    title: '외국인 직업신고서',
    subtitle: 'FOREIGNER OCCUPATION REPORT',
    sections: [
      {
        title: '인적사항',
        fields: [
          { label: '성 명 (영문)', key: '성명(영문)', colSpan: 2 },
          { label: '성 별', key: '성별' },
          { label: '생년월일', key: '생년월일' },
          { label: '국 적', key: '국적' },
          { label: '여권번호', key: '여권번호' },
          { label: '체류자격', key: '체류자격', colSpan: 2 },
        ],
      },
      {
        title: '직업 분류',
        fields: [
          { label: '직업분류', key: '직업분류', colSpan: 2 },
          { label: '근무처 명칭', key: '근무처명칭', colSpan: 2 },
          { label: '근무처 소재지', key: '근무처소재지', colSpan: 2 },
        ],
      },
    ],
  },
  identity_guarantee: {
    title: '신원보증서',
    subtitle: 'IDENTITY GUARANTEE LETTER',
    sections: [
      {
        title: '피보증 외국인',
        fields: [
          { label: '성 명', key: '피보증인성명', colSpan: 2 },
          { label: '국 적', key: '피보증인국적' },
          { label: '생년월일', key: '피보증인생년월일' },
          { label: '여권번호', key: '피보증인여권번호' },
          { label: '체류자격', key: '피보증인체류자격' },
        ],
      },
      {
        title: '보증인',
        fields: [
          { label: '성 명', key: '보증인성명', colSpan: 2 },
          { label: '주민등록번호', key: '보증인주민등록번호' },
          { label: '주 소', key: '보증인주소', colSpan: 2 },
          { label: '직 업', key: '보증인직업' },
          { label: '연락처', key: '보증인연락처' },
          { label: '관 계', key: '보증인관계' },
        ],
      },
      {
        title: '보증 기간 및 내용',
        fields: [
          { label: '보증기간(시작)', key: '보증기간시작' },
          { label: '보증기간(종료)', key: '보증기간종료' },
          { label: '보증내용', key: '보증내용', colSpan: 2 },
          { label: '보증사유', key: '보증사유', colSpan: 2 },
        ],
      },
    ],
  },
  residence_confirmation: {
    title: '거주숙소 확인서',
    subtitle: 'RESIDENCE CONFIRMATION',
    sections: [
      {
        title: '외국인 정보',
        fields: [
          { label: '성 명', key: '외국인성명', colSpan: 2 },
          { label: '국 적', key: '외국인국적' },
          { label: '생년월일', key: '외국인생년월일' },
          { label: '여권번호', key: '외국인여권번호' },
          { label: '체류자격', key: '외국인체류자격' },
          { label: '숙소유형', key: '숙소유형' },
          { label: '숙소주소', key: '숙소주소', colSpan: 2 },
        ],
      },
      {
        title: '숙소 제공자',
        fields: [
          { label: '성 명', key: '제공자성명', colSpan: 2 },
          { label: '생년월일', key: '제공자생년월일' },
          { label: '주 소', key: '제공자주소', colSpan: 2 },
          { label: '연락처', key: '제공자연락처' },
          { label: '관 계', key: '제공자관계' },
          { label: '제공기간(시작)', key: '제공기간시작' },
          { label: '제공기간(종료)', key: '제공기간종료' },
        ],
      },
    ],
  },
};

// Get flat field index across all sections for sequential delay
function getFlatFieldIndex(sections: FormSection[], sectionIdx: number, fieldIdx: number): number {
  let index = 0;
  for (let s = 0; s < sectionIdx; s++) {
    index += sections[s].fields.length;
  }
  return index + fieldIdx;
}

function FilledValue({
  value,
  animate,
  delayMs,
}: {
  value: string | undefined;
  animate: boolean;
  delayMs: number;
}) {
  const [show, setShow] = useState(!animate);
  const [isActive, setIsActive] = useState(false);
  const [justFilled, setJustFilled] = useState(false);

  useEffect(() => {
    if (!animate || !value) return;

    // Show cursor blink at this field's turn
    const activeTimer = setTimeout(() => setIsActive(true), delayMs - 100);
    // Fill the value
    const showTimer = setTimeout(() => {
      setShow(true);
      setIsActive(false);
      setJustFilled(true);
    }, delayMs);
    // Remove glow after a bit
    const glowTimer = setTimeout(() => setJustFilled(false), delayMs + 800);

    return () => {
      clearTimeout(activeTimer);
      clearTimeout(showTimer);
      clearTimeout(glowTimer);
    };
  }, [animate, value, delayMs]);

  if (!value) {
    return <span className="text-black/15 text-sm">_______________</span>;
  }

  if (!show) {
    return (
      <span className="inline-flex items-center gap-1">
        {isActive && (
          <span className="inline-block w-0.5 h-4 bg-primary animate-pulse" />
        )}
        <span className="inline-block h-4 w-24 animate-pulse rounded bg-primary/10" />
      </span>
    );
  }

  return (
    <span
      className={`text-sm font-semibold text-primary-dark px-1.5 py-0.5 rounded transition-all duration-500 ${
        justFilled
          ? 'bg-primary/15 shadow-[0_0_8px_rgba(36,99,235,0.3)] scale-105'
          : 'bg-primary/8'
      }`}
      style={{
        display: 'inline-block',
        transform: justFilled ? 'scale(1.05)' : 'scale(1)',
        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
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
  const [cardVisible, setCardVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Card entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setCardVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Trigger animation when OCR data arrives
  useEffect(() => {
    if (ocrData && !animateFields) {
      setAnimateFields(true);
    }
  }, [ocrData, animateFields]);

  if (!template) return null;

  return (
    <div
      ref={cardRef}
      className="rounded-xl border border-black/8 bg-white shadow-sm overflow-hidden transition-all duration-700"
      style={{
        opacity: cardVisible ? 1 : 0,
        transform: cardVisible ? 'translateY(0)' : 'translateY(16px)',
      }}
    >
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
        {template.sections.map((section, sIdx) => (
          <div key={section.title} className="mb-4 last:mb-0">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-black/8" />
              <span className="text-xs font-bold text-black/40 tracking-wider">{section.title}</span>
              <div className="h-px flex-1 bg-black/8" />
            </div>

            <div className="grid grid-cols-2 gap-px bg-black/5 rounded-lg overflow-hidden border border-black/5">
              {section.fields.map((field, fIdx) => {
                const flatIdx = getFlatFieldIndex(template.sections, sIdx, fIdx);
                return (
                  <div
                    key={field.key}
                    className={`bg-white p-3 ${field.colSpan === 2 ? 'col-span-2' : ''}`}
                  >
                    <div className="text-[11px] text-black/35 mb-1 font-medium">{field.label}</div>
                    <FilledValue
                      value={ocrData?.[field.key]}
                      animate={animateFields}
                      delayMs={350 * flatIdx + 300}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Empty state when no OCR yet */}
        {!ocrData && !isProcessing && (
          <div className="text-center py-6 text-sm text-black/20">
            자동 채움을 기다리고 있습니다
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
