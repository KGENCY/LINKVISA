import type { DocumentTypeDef } from '@/types/case';

const ALL_VISAS = ['E-7', 'E-9', 'D-10', 'D-2', 'F-6', 'F-2', 'H-2'];

export const documentRegistry: DocumentTypeDef[] = [
  {
    id: 'passport',
    label: '여권 사본',
    category: 'foreigner',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['성명(영문)', '성별', '생년월일', '국적', '여권번호', '여권만료일'],
    requiredForVisas: ALL_VISAS,
  },
  {
    id: 'photo',
    label: '증명사진',
    category: 'foreigner',
    source: 'upload',
    step: 'upload',
    requiredForVisas: ALL_VISAS,
  },
  {
    id: 'resume',
    label: '이력서',
    category: 'foreigner',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['성명', '학력', '경력사항', '자격증', '기술스택'],
    requiredForVisas: ['E-7', 'D-10'],
  },
  {
    id: 'degree_cert',
    label: '학위증명서',
    category: 'foreigner',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['성명', '학교명', '학위', '전공', '졸업일자'],
    requiredForVisas: ['E-7', 'D-10'],
  },
  {
    id: 'business_reg',
    label: '사업자등록증',
    category: 'company',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['상호', '대표자', '사업자등록번호', '사업장소재지', '업태', '종목'],
    requiredForVisas: ALL_VISAS,
  },
  {
    id: 'employment_contract',
    label: '고용계약서',
    category: 'company',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['근로자명', '직위', '계약기간', '급여', '근무지'],
    requiredForVisas: ['E-7', 'E-9'],
  },
  {
    id: 'tax_cert',
    label: '납세증명서',
    category: 'company',
    source: 'upload',
    step: 'upload',
    requiredForVisas: ['E-7', 'E-9'],
  },
  {
    id: 'unified_application',
    label: '통합신청서',
    category: 'generated',
    source: 'form-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  {
    id: 'occupation_report',
    label: '외국인 직업신고서',
    category: 'generated',
    source: 'form-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  {
    id: 'identity_guarantee',
    label: '신원보증서',
    category: 'generated',
    source: 'form-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  {
    id: 'residence_confirmation',
    label: '거주숙소 확인서',
    category: 'generated',
    source: 'form-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  {
    id: 'employment_reason',
    label: '고용 사유서',
    category: 'generated',
    source: 'ai-generate',
    step: 'generate',
    requiredForVisas: ['E-7'],
  },
  {
    id: 'job_description',
    label: '직무기술서',
    category: 'generated',
    source: 'ai-generate',
    step: 'generate',
    requiredForVisas: ['E-7', 'D-10'],
  },
  {
    id: 'marriage_cert',
    label: '혼인관계증명서',
    category: 'foreigner',
    source: 'upload',
    step: 'ocr',
    ocrFields: ['성명', '배우자성명', '혼인일자', '등록기준지'],
    requiredForVisas: ['F-6'],
  },
];

export const visaTypes = [
  { code: 'E-7', label: '특정활동', desc: '전문인력 취업' },
  { code: 'E-9', label: '비전문취업', desc: '제조·건설 등' },
  { code: 'D-10', label: '구직', desc: '구직활동 체류' },
  { code: 'D-2', label: '유학', desc: '유학 체류' },
  { code: 'F-6', label: '결혼이민', desc: '배우자 초청' },
  { code: 'F-2', label: '거주', desc: '장기거주 자격' },
  { code: 'H-2', label: '방문취업', desc: '동포 취업' },
];

export function getDocumentsForVisa(visaCode: string): DocumentTypeDef[] {
  return documentRegistry.filter((d) => d.requiredForVisas.includes(visaCode));
}

