const mockOcrResults: Record<string, Record<string, string>> = {
  passport: {
    '성명(영문)': 'NGUYEN VAN A',
    '성별': '남',
    '생년월일': '1990-05-12',
    '국적': '베트남',
    '여권번호': 'C1234567',
    '여권만료일': '2028-03-15',
  },
  resume: {
    '성명': 'NGUYEN VAN A',
    '학력': '하노이 공과대학교 컴퓨터공학 학사',
    '경력사항': '(주)베트남테크 소프트웨어 개발자 3년',
    '자격증': 'AWS Solutions Architect',
    '기술스택': 'Java, Spring Boot, React, PostgreSQL',
  },
  degree_cert: {
    '성명': 'NGUYEN VAN A',
    '학교명': 'Hanoi University of Science and Technology',
    '학위': 'Bachelor of Science',
    '전공': 'Computer Science',
    '졸업일자': '2013-06-15',
  },
  business_reg: {
    '상호': '(주)링크비자',
    '대표자': '김대표',
    '사업자등록번호': '123-45-67890',
    '사업장소재지': '서울특별시 강남구 테헤란로 123',
    '업태': '서비스업',
    '종목': '소프트웨어 개발',
  },
  employment_contract: {
    '근로자명': 'NGUYEN VAN A',
    '직위': '소프트웨어 엔지니어',
    '계약기간': '2024-04-01 ~ 2026-03-31',
    '급여': '월 4,000,000원',
    '근무지': '서울특별시 강남구 테헤란로 123',
  },
  marriage_cert: {
    '성명': 'NGUYEN THI B',
    '배우자성명': '이철수',
    '혼인일자': '2023-08-20',
    '등록기준지': '서울특별시 서초구',
  },
};

export function runMockOcr(documentTypeId: string): Promise<Record<string, string>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockOcrResults[documentTypeId] ?? {});
    }, 1500);
  });
}
