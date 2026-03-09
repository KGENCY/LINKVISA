import type { ManualFieldDef } from '@/types/case';

export const manualFieldRegistry: ManualFieldDef[] = [
  // ── 신청인 정보 (applicant) ──
  {
    id: 'applicant_address_kr',
    label: '한국 내 체류지 주소',
    section: 'applicant',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 서울특별시 강남구 테헤란로 123',
  },
  {
    id: 'applicant_phone_kr',
    label: '연락처 (한국)',
    section: 'applicant',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 010-1234-5678',
  },
  {
    id: 'applicant_email',
    label: '이메일',
    section: 'applicant',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: example@email.com',
  },
  {
    id: 'applicant_name_kr',
    label: '성명(한글)',
    section: 'applicant',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 응우옌반아',
  },

  // ── 입국/체류 정보 (entry) ──
  {
    id: 'entry_date',
    label: '입국 예정일',
    section: 'entry',
    fieldType: 'date',
    required: true,
    requiredForVisas: [],
  },
  {
    id: 'stay_duration',
    label: '체류 예정 기간',
    section: 'entry',
    fieldType: 'text',
    required: true,
    requiredForVisas: [],
    placeholder: '예: 1년, 6개월',
  },
  {
    id: 'visa_change_extend',
    label: '체류자격 변경/연장 여부',
    section: 'entry',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: [],
  },

  // ── 신청 사유 (reason) ──
  {
    id: 'application_reason',
    label: '초청/신청 사유',
    section: 'reason',
    fieldType: 'textarea',
    required: true,
    requiredForVisas: [],
    placeholder: '비자 신청 사유를 상세히 기재해 주세요',
  },
  {
    id: 'cost_bearer',
    label: '비용 부담자',
    section: 'reason',
    fieldType: 'select',
    options: [
      { value: '본인', label: '본인' },
      { value: '초청인', label: '초청인' },
      { value: '기타', label: '기타' },
    ],
    defaultValue: '초청인',
    required: false,
    requiredForVisas: [],
  },

  // ── 가족관계 (family) — F-6 등 해당 비자만 ──
  {
    id: 'has_accompanying_family',
    label: '동반가족 여부',
    section: 'family',
    fieldType: 'radio',
    options: [
      { value: '예', label: '예' },
      { value: '아니오', label: '아니오' },
    ],
    defaultValue: '아니오',
    required: false,
    requiredForVisas: ['F-6', 'F-2', 'F-5'],
  },
  {
    id: 'accompanying_family_count',
    label: '동반가족 인원',
    section: 'family',
    fieldType: 'text',
    required: false,
    requiredForVisas: ['F-6', 'F-2', 'F-5'],
    placeholder: '예: 2명',
  },

  // ── 기타 (other) — 기본값 자동 세팅, 접힌 상태 ──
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
  { label: string; defaultOpen: boolean; visaFilter?: string[] }
> = {
  applicant: { label: '신청인 정보', defaultOpen: true },
  entry: { label: '입국/체류 정보', defaultOpen: true },
  reason: { label: '신청 사유', defaultOpen: true },
  family: { label: '가족관계', defaultOpen: false, visaFilter: ['F-6', 'F-2', 'F-5'] },
  other: { label: '기타', defaultOpen: false },
};

export const sectionOrder: ManualFieldDef['section'][] = [
  'applicant',
  'entry',
  'reason',
  'family',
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
