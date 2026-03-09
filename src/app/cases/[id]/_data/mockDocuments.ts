export type DocStatus = "업로드 전" | "OCR 처리 중" | "완료";

export interface CaseDocument {
  name: string;
  status: DocStatus;
}

export const foreignerDocs: CaseDocument[] = [
  { name: "여권 사본", status: "완료" },
  { name: "증명사진", status: "완료" },
  { name: "이력서 (경력기술)", status: "OCR 처리 중" },
  { name: "학위증명서", status: "업로드 전" },
];

export const companyDocs: CaseDocument[] = [
  { name: "사업자등록증", status: "완료" },
  { name: "고용계약서", status: "OCR 처리 중" },
  { name: "납세증명서", status: "업로드 전" },
  { name: "고용보험 가입증명", status: "업로드 전" },
];
