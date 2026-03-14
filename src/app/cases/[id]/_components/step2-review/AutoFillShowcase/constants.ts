import type { DocumentDef } from './types';

/** 타이밍 설정 */
export const TIMING = {
  CHAR_SPEED: 60,
  CHAR_SPEED_VARIANCE: 30,
  FIELD_DELAY: 400,
  FIELD_START_DELAY: 800,
  PHASE_TRANSITION: 1500,
  AI_CHAR_SPEED: 35,
  AI_START_DELAY: 2000,
  COMPLETE_DELAY: 800,
  CHUNK_TRANSITION: 600,
} as const;

/** 청크 사이즈 (한 번에 보여줄 필드 수) */
export const CHUNK_SIZE = 4;

/** 페이즈별 라벨 */
export const PHASE_LABELS = [
  '통합신청서 · 외국인 직업신고서',
  '체류자격 변경 신청서 · 사증발급인정서',
  '고용사유서',
];

/** 쇼케이스 문서 데이터 */
export const SHOWCASE_DOCUMENTS: DocumentDef[][] = [
  [
    {
      id: 'unified_application',
      title: '통합신청서',
      subtitle: 'UNIFIED APPLICATION FORM',
      icon: 'form',
      fields: [
        { label: '성명(영문)', value: 'JOHN SMITH' },
        { label: '생년월일', value: '1990-05-15' },
        { label: '국적', value: '미국' },
        { label: '여권번호', value: 'M12345678' },
        { label: '체류자격', value: 'E-7 (전문인력)' },
        { label: '초청기관명', value: '(주)테크솔루션' },
        { label: '직위', value: 'Senior Developer' },
        { label: '급여', value: '60,000,000원' },
      ],
    },
    {
      id: 'occupation_report',
      title: '외국인 직업신고서',
      subtitle: 'FOREIGNER OCCUPATION REPORT',
      icon: 'form',
      fields: [
        { label: '직업분류', value: '컴퓨터 시스템 설계 및 분석' },
        { label: '근무처 명칭', value: '(주)테크솔루션' },
        { label: '근무처 소재지', value: '서울특별시 강남구 테헤란로 123' },
      ],
    },
  ],
  [
    {
      id: 'status_change_app',
      title: '체류자격 변경 신청서',
      subtitle: 'STATUS CHANGE APPLICATION',
      icon: 'form',
      fields: [
        { label: '현재 체류자격', value: 'D-10 (구직)' },
        { label: '변경 체류자격', value: 'E-7 (특정활동)' },
        { label: '변경 사유', value: '취업' },
        { label: '신청인 성명', value: 'JOHN SMITH' },
      ],
    },
    {
      id: 'visa_issuance_app',
      title: '사증발급인정서 신청서',
      subtitle: 'VISA ISSUANCE APPLICATION',
      icon: 'form',
      fields: [
        { label: '초청기관명', value: '(주)테크솔루션' },
        { label: '사업자등록번호', value: '123-45-67890' },
        { label: '초청사유', value: 'E-7 전문인력 초청' },
        { label: '체류예정기간', value: '2년' },
      ],
    },
  ],
  [
    {
      id: 'employment_reason',
      title: '고용 사유서',
      subtitle: 'AI 자동 생성',
      icon: 'ai',
      fields: [],
    },
  ],
];

/** AI 생성 텍스트 */
export const AI_CONTENT: Record<string, string> = {
  employment_reason: `1. 고용 사유

당사 (주)테크솔루션은 AI/ML 기반 솔루션을 개발하는
IT 전문 기업으로서, 글로벌 시장 진출을 위한
핵심 인력이 필요합니다.

JOHN SMITH는 미국 UC Berkeley에서
컴퓨터공학 석사학위를 취득하고,
5년간 실리콘밸리에서 AI 엔지니어로
근무한 전문 인력입니다.

국내에서 해당 분야의 전문 인력을
확보하기 어려운 상황이며,
해당 외국인의 전문 지식과 경험은
당사의 핵심 사업 성장에 필수적입니다.`,
};
