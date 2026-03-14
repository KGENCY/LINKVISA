import type { ManualFieldDef } from '@/types/case';

export const manualFieldRegistry: ManualFieldDef[] = [
  // ── 통합신청서 관련 ──
  {
    id: 'applicant_phone_kr',
    label: '연락처 (한국)',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 010-1234-5678',
    halfWidth: true,
  },
  {
    id: 'entry_date',
    label: '입국 예정일',
    section: 'unified_app',
    fieldType: 'date',
    required: true,
    requiredForVisas: [],
    halfWidth: true,
  },
  {
    id: 'stay_duration',
    label: '체류 예정 기간',
    section: 'unified_app',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 1년, 6개월',
    halfWidth: true,
  },
  {
    id: 'annual_income',
    label: '연 소득금액 (만원)',
    section: 'unified_app',
    fieldType: 'text',
    required: false,
    requiredForVisas: [],
    placeholder: '예: 3600',
    halfWidth: true,
  },
  {
    id: 'refund_bank_account',
    label: '환불용 계좌번호',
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
    halfWidth: true,
  },

  // ── 고용사유서 관련 (E-7) ──
  {
    id: 'company_capital',
    label: '자본금 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 500',
    halfWidth: true,
  },
  {
    id: 'company_revenue',
    label: '총매출액 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 2000',
    halfWidth: true,
  },
  {
    id: 'company_debt',
    label: '부채총액 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 300',
    halfWidth: true,
  },
  {
    id: 'company_profit',
    label: '영업이익 (백만원)',
    section: 'employment_reason',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['E-7'],
    placeholder: '예: 150',
    halfWidth: true,
  },
  {
    id: 'employee_count',
    label: '상시종업원수',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 45',
    halfWidth: true,
  },
  {
    id: 'foreign_expert_count',
    label: '현재 외국전문인력수',
    section: 'employment_reason',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['E-7'],
    placeholder: '예: 3',
    halfWidth: true,
  },

  // ── 신원보증서 관련 (F-6) ──
  {
    id: 'guarantor_name',
    label: '신원보증인 성명',
    section: 'guarantor',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 이철수',
    halfWidth: true,
  },
  {
    id: 'guarantor_relation',
    label: '피보증인과의 관계',
    section: 'guarantor',
    fieldType: 'select',
    options: [
      { value: '배우자', label: '배우자' },
      { value: '친족', label: '친족' },
      { value: '지인', label: '지인' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['F-6'],
    halfWidth: true,
  },
  {
    id: 'guarantor_phone',
    label: '보증인 연락처',
    section: 'guarantor',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['F-6'],
    placeholder: '예: 010-1234-5678',
    halfWidth: true,
  },
  {
    id: 'guarantee_period',
    label: '보증 기간',
    section: 'guarantor',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['F-6'],
    placeholder: '예: 2년',
    halfWidth: true,
  },

  // ── 외국인 배우자 초청장 관련 (F-6) ──
  {
    id: 'inviter_name',
    label: '초청인 성명',
    section: 'spouse_invitation',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 이철수',
    halfWidth: true,
  },
  {
    id: 'inviter_id_number',
    label: '초청인 주민등록번호',
    section: 'spouse_invitation',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 850101-1234567',
    halfWidth: true,
  },
  {
    id: 'inviter_phone',
    label: '초청인 연락처',
    section: 'spouse_invitation',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 010-1234-5678',
    halfWidth: true,
  },
  {
    id: 'inviter_address',
    label: '초청인 주소',
    section: 'spouse_invitation',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 서울특별시 서초구 ...',
  },
  {
    id: 'inviter_occupation',
    label: '초청인 직업',
    section: 'spouse_invitation',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['F-6'],
    placeholder: '예: 회사원',
    halfWidth: true,
  },

  // ── 결혼배경진술서 관련 (F-6) ──
  {
    id: 'first_meeting',
    label: '처음 만난 시기 및 경위',
    section: 'marriage_background',
    fieldType: 'textarea',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 2022년 3월 친구 소개로 처음 만남',
  },
  {
    id: 'dating_period',
    label: '교제 기간',
    section: 'marriage_background',
    fieldType: 'text',
    required: true,
    requiredForVisas: ['F-6'],
    placeholder: '예: 약 1년 6개월',
    halfWidth: true,
  },
  {
    id: 'marriage_decision',
    label: '결혼 결심 계기',
    section: 'marriage_background',
    fieldType: 'textarea',
    required: false,
    requiredForVisas: ['F-6'],
    placeholder: '결혼을 결심하게 된 이유를 간단히 적어주세요',
  },
  {
    id: 'communication_method',
    label: '의사소통 방법',
    section: 'marriage_background',
    fieldType: 'select',
    options: [
      { value: '한국어', label: '한국어' },
      { value: '배우자 모국어', label: '배우자 모국어' },
      { value: '영어', label: '영어' },
      { value: '통역', label: '통역' },
      { value: '기타', label: '기타' },
    ],
    required: true,
    requiredForVisas: ['F-6'],
    halfWidth: true,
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
    halfWidth: true,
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
    halfWidth: true,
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
    halfWidth: true,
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
    halfWidth: true,
  },
];

export const sectionMeta: Record<
  ManualFieldDef['section'],
  { label: string; defaultOpen: boolean; visaFilter?: string[] }
> = {
  unified_app: {
    label: '통합신청서',
    defaultOpen: true,
  },
  employment_reason: {
    label: '고용사유서 수치 정보',
    defaultOpen: true,
    visaFilter: ['E-7'],
  },
  guarantor: {
    label: '신원보증서',
    defaultOpen: true,
    visaFilter: ['F-6'],
  },
  spouse_invitation: {
    label: '외국인 배우자 초청장',
    defaultOpen: true,
    visaFilter: ['F-6'],
  },
  marriage_background: {
    label: '결혼배경진술서',
    defaultOpen: true,
    visaFilter: ['F-6'],
  },
  other: {
    label: '기타',
    defaultOpen: false,
  },
};

export const sectionOrder: ManualFieldDef['section'][] = [
  'unified_app',
  'employment_reason',
  'guarantor',
  'spouse_invitation',
  'marriage_background',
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
