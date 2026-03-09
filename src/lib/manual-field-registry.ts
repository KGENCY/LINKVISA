import type { ManualFieldDef } from '@/types/case';

export const manualFieldRegistry: ManualFieldDef[] = [
  // ── 통합신청서 관련 (여권·사업자등록증에서 추출 불가능한 항목) ──
  {
    id: 'applicant_name_kr',
    label: '성명(한글)',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 응우옌반아',
  },
  {
    id: 'applicant_address_kr',
    label: '한국 내 체류지 주소',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 서울특별시 강남구 테헤란로 123',
  },
  {
    id: 'applicant_phone_kr',
    label: '연락처 (한국)',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 010-1234-5678',
  },
  {
    id: 'entry_date',
    label: '입국 예정일',
    section: 'unified_app',
    fieldType: 'date',
    required: true,
    requiredForVisas: [],
  },
  {
    id: 'stay_duration',
    label: '체류 예정 기간',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 1년, 6개월',
  },
  {
    id: 'annual_income',
    label: '연 소득금액 (만원)',
    section: 'unified_app',
    fieldType: 'text',
    required: false,
    requiredForVisas: [],
    placeholder: '예: 3600',
  },
  {
    id: 'refund_bank_account',
    label: '환불용 계좌번호 (외국인등록 재발급 시)',
    section: 'unified_app',
    fieldType: 'text',
    required: false,
    requiredForVisas: [],
    placeholder: '예: 국민은행 123-456-789012',
  },
  {
    id: 'cost_bearer',
    label: '체류비용 부담자',
    section: 'unified_app',
    fieldType: 'select',
    options: [
      { value: '본인', label: '본인' },
      { value: '초청인', label: '초청인(고용주)' },
      { value: '기타', label: '기타' },
    ],
    defaultValue: '초청인',
    required: false,
    requiredForVisas: [],
  },

  // ── 고용사유서 관련 (회사 재무/인력 현황 — 사업자등록증에 없는 변동 데이터) ──
  {
    id: 'company_capital',
    label: '자본금 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 500',
  },
  {
    id: 'company_revenue',
    label: '총매출액 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 2000',
  },
  {
    id: 'company_debt',
    label: '부채총액 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 300',
  },
  {
    id: 'company_profit',
    label: '영업이익 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 150',
  },
  {
    id: 'employee_count',
    label: '상시종업원수',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 45',
  },
  {
    id: 'foreign_expert_count',
    label: '현재 외국전문인력수',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 3',
  },
  {
    id: 'company_intro',
    label: '회사 및 사업(업무) 소개',
    section: 'employment_reason',
    fieldType: 'textarea',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '주요 사업 분야, 제품/서비스 등을 간략히 기재',
  },
  {
    id: 'hire_reason',
    label: '고용사유 (전문인력의 기술과 업무 연관성)',
    section: 'employment_reason',
    fieldType: 'textarea',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '외국인력 도입 업무와의 연관성, 국내인력 채용 노력 등을 기재',
  },
  {
    id: 'tech_effect',
    label: '기술도입 및 전문외국인력 고용 효과',
    section: 'employment_reason',
    fieldType: 'textarea',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '도입기술 분야, 희소성, 전문성, 기대효과 등',
  },
  {
    id: 'utilization_plan',
    label: '활용계획',
    section: 'employment_reason',
    fieldType: 'textarea',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '향후 인력 활용 계획',
  },

  // ── 신원보증서 관련 (보증인 정보 — 업로드 서류에 전혀 없는 제3자 정보) ──
  {
    id: 'guarantor_name',
    label: '신원보증인 성명',
    section: 'guarantor',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 김철수',
  },
  {
    id: 'guarantor_relation',
    label: '피보증인과의 관계',
    section: 'guarantor',
    fieldType: 'select',
    options: [
      { value: '고용주', label: '고용주' },
      { value: '친족', label: '친족' },
      { value: '지인', label: '지인' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['E-7'],
  },
  {
    id: 'guarantor_workplace',
    label: '보증인 근무처',
    section: 'guarantor',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: (주)테크솔루션',
  },
  {
    id: 'guarantor_position',
    label: '보증인 직위',
    section: 'guarantor',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 대표이사',
  },
  {
    id: 'guarantor_workplace_address',
    label: '보증인 근무처 주소',
    section: 'guarantor',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 서울특별시 강남구 역삼로 123',
  },
  {
    id: 'guarantor_phone',
    label: '보증인 연락처',
    section: 'guarantor',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 02-1234-5678',
  },

  // ── 거주숙소 확인서 관련 (숙소 제공자 정보 — 별도 인물/기관 정보) ──
  {
    id: 'landlord_name',
    label: '숙소 제공자 성명',
    section: 'residence',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 박영희 / (주)테크솔루션',
  },
  {
    id: 'landlord_nationality',
    label: '숙소 제공자 국적',
    section: 'residence',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 대한민국',
  },
  {
    id: 'landlord_relation',
    label: '외국인과의 관계',
    section: 'residence',
    fieldType: 'select',
    options: [
      { value: '친족', label: '친족' },
      { value: '고용주', label: '고용주' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['E-7'],
  },
  {
    id: 'ownership_type',
    label: '소유형태',
    section: 'residence',
    fieldType: 'select',
    options: [
      { value: '자가', label: '자가' },
      { value: '임대', label: '임대' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['E-7'],
  },
  {
    id: 'residence_type',
    label: '주거형태',
    section: 'residence',
    fieldType: 'select',
    options: [
      { value: '개인주택 등', label: '개인주택 등' },
      { value: '기숙사', label: '기숙사' },
      { value: '숙박시설', label: '숙박시설' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['E-7'],
  },
  {
    id: 'residence_start_date',
    label: '숙소 제공 시작일',
    section: 'residence',
    fieldType: 'date',
    required: false,
    requiredForVisas: ['E-7'],
  },

  // ── 기타 (기본값 자동 설정) ──
  {
    id: 'criminal_record',
    label: '범죄경력',
    section: 'other',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: [],
  },
  {
    id: 'deportation_history',
    label: '강제퇴거/출국명령 이력',
    section: 'other',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: [],
  },
  {
    id: 'previous_visit',
    label: '이전 한국 방문 이력',
    section: 'other',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: [],
  },
  {
    id: 'stay_experience',
    label: '한국 내 체류 경험',
    section: 'other',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: [],
  },
];

export const sectionMeta: Record<
  ManualFieldDef['section'],
  { label: string; defaultOpen: boolean; visaFilter?: string[]; desc?: string }
> = {
  unified_app: {
    label: '통합신청서',
    defaultOpen: true,
    desc: '여권·사업자등록증에서 뽑을 수 없는 정보',
  },
  employment_reason: {
    label: '고용사유서 (활용계획서)',
    defaultOpen: true,
    visaFilter: ['E-7'],
    desc: '회사 재무·인력 현황 및 고용사유 서술',
  },
  guarantor: {
    label: '신원보증서',
    defaultOpen: true,
    visaFilter: ['E-7'],
    desc: '신원보증인(제3자) 정보 — 업로드 서류에 없음',
  },
  residence: {
    label: '거주숙소 확인서',
    defaultOpen: true,
    visaFilter: ['E-7'],
    desc: '숙소 제공자 및 주거 정보',
  },
  other: {
    label: '기타',
    defaultOpen: false,
    desc: '기본값이 자동 설정되어 있습니다',
  },
};

export const sectionOrder: ManualFieldDef['section'][] = [
  'unified_app',
  'employment_reason',
  'guarantor',
  'residence',
  'other',
];

export function getFieldsForVisa(visaType: string): ManualFieldDef[] {
  return manualFieldRegistry.filter(
    (f) => f.requiredForVisas.length === 0 || f.requiredForVisas.includes(visaType)
  );
}

export function getDefaultValues(visaType: string): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const field of getFieldsForVisa(visaType)) {
    if (field.defaultValue) {
      defaults[field.id] = field.defaultValue;
    }
  }
  return defaults;
}
