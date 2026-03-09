export interface Case {
  id: string;
  name: string;
  visa: string;
  status: "진행 중" | "서류 대기" | "완료";
  docs: string;
}

export const mockCases: Case[] = [
  { id: "1", name: "Nguyen Van A", visa: "E-7", status: "진행 중", docs: "3/5" },
  { id: "2", name: "Wang Li", visa: "D-10", status: "서류 대기", docs: "1/4" },
  { id: "3", name: "Kim Alex", visa: "F-2", status: "완료", docs: "6/6" },
];
