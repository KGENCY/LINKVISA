export interface VisaType {
  code: string;
  label: string;
  desc: string;
}

export const visaTypes: VisaType[] = [
  { code: "E-7", label: "특정활동", desc: "전문인력 취업" },
  { code: "D-10", label: "구직", desc: "구직활동 체류" },
  { code: "F-2", label: "거주", desc: "장기거주 자격" },
  { code: "E-9", label: "비전문취업", desc: "제조·건설 등" },
  { code: "H-2", label: "방문취업", desc: "동포 취업" },
  { code: "D-2→D-10", label: "유학→구직", desc: "자격변경" },
  { code: "D-10→E-7", label: "구직→특정활동", desc: "자격변경" },
];

export const requiredDocs = [
  "여권 사본",
  "증명사진 (3.5×4.5cm)",
  "통합신청서",
  "체류자격별 입증서류",
  "수수료 납부 영수증",
];
