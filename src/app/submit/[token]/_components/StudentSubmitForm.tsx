'use client';

import { useState, useCallback } from 'react';
import { useCaseStore } from '@/store/case-store';
import { D2_STUDENT_FIELDS, getStudentDocuments } from '@/lib/document-registry';
import { readFileAsDataUrl, formatFileSize } from '@/lib/file-utils';
import type { Case, FileHandle, DocumentTypeDef } from '@/types/case';

interface StudentSubmitFormProps {
  caseData: Case;
  token: string;
}

function FileUploadSlot({
  docType,
  file,
  onFileSelect,
}: {
  docType: DocumentTypeDef;
  file: FileHandle | null;
  onFileSelect: (docTypeId: string, file: FileHandle) => void;
}) {
  const handleChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const handle = await readFileAsDataUrl(f);
      onFileSelect(docType.id, handle);
    },
    [docType.id, onFileSelect]
  );

  return (
    <div
      className={`relative rounded-2xl border-2 border-dashed p-5 transition-all ${
        file
          ? 'border-primary/30 bg-primary/[0.03]'
          : 'border-black/10 bg-white hover:border-primary/30'
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
            file ? 'bg-primary/10 text-primary' : 'bg-black/5 text-black/30'
          }`}
        >
          {file ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[17px] font-semibold text-black/85">{docType.label}</div>
          {file && (
            <div className="text-sm text-primary/70 mt-0.5">
              {file.name} ({formatFileSize(file.size)})
            </div>
          )}
        </div>
        {file && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            완료
          </span>
        )}
      </div>
      <input
        type="file"
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={handleChange}
        accept="image/*,.pdf"
      />
    </div>
  );
}

export default function StudentSubmitForm({ caseData, token }: StudentSubmitFormProps) {
  const submitStudentData = useCaseStore((s) => s.submitStudentData);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, FileHandle>>({});
  const [submitted, setSubmitted] = useState(false);

  const studentDocs = getStudentDocuments();

  const handleFieldChange = (id: string, value: string) => {
    setFields((prev) => ({ ...prev, [id]: value }));
  };

  const handleFileSelect = useCallback((docTypeId: string, file: FileHandle) => {
    setUploadedFiles((prev) => ({ ...prev, [docTypeId]: file }));
  }, []);

  const requiredFieldsFilled = D2_STUDENT_FIELDS
    .filter((f) => f.required)
    .every((f) => fields[f.id]?.trim());

  const handleSubmit = () => {
    if (!requiredFieldsFilled) return;

    const docs = Object.entries(uploadedFiles).map(([docTypeId, file]) => ({
      docTypeId,
      file,
    }));

    const success = submitStudentData(token, fields, docs);
    if (success) setSubmitted(true);
  };

  if (submitted || caseData.studentSubmission) {
    return (
      <div className="mx-auto max-w-lg px-5 py-20 text-center" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-black/85 mb-3">제출 완료</h1>
        <p className="text-base text-black/50 leading-relaxed">
          서류가 정상적으로 제출되었습니다.<br />
          담당자가 확인 후 안내드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-8" style={{ animation: 'fadeInUp 0.4s ease-out' }}>
      {/* 헤더 */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
            </svg>
          </div>
          <span className="text-sm font-medium text-primary">{caseData.companyName}</span>
        </div>
        <h1 className="text-[28px] font-bold tracking-tight text-black/90 leading-tight">
          유학 비자 신청에 필요한<br />서류를 제출해 주세요
        </h1>
        <p className="mt-3 text-base text-black/45">
          아래 정보를 입력하고 서류를 업로드하면, 담당자에게 자동으로 전달됩니다.
        </p>
      </div>

      {/* 기본 정보 입력 */}
      <div className="mb-8 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-black/80">기본 정보</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {D2_STUDENT_FIELDS.map((field) => (
            <div key={field.id} className={field.id === 'student_address_kr' ? 'sm:col-span-2' : ''}>
              <label className="mb-1.5 block text-sm font-semibold text-black/55">
                {field.label}
                {field.required && <span className="ml-1 text-red-400">*</span>}
              </label>
              <input
                type={field.type}
                value={fields[field.id] ?? ''}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                placeholder={field.placeholder}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3.5 text-[15px] text-black/80 placeholder:text-black/25 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 서류 업로드 */}
      <div className="mb-8 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-black/80">서류 업로드</h2>
        <div className="space-y-3">
          {studentDocs.map((doc) => (
            <FileUploadSlot
              key={doc.id}
              docType={doc}
              file={uploadedFiles[doc.id] ?? null}
              onFileSelect={handleFileSelect}
            />
          ))}
        </div>
      </div>

      {/* 제출 버튼 */}
      <button
        onClick={handleSubmit}
        disabled={!requiredFieldsFilled}
        className="w-full rounded-2xl bg-primary py-4.5 text-[17px] font-semibold text-white transition-all hover:bg-primary-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30"
      >
        서류 제출하기
      </button>
      <p className="mt-3 text-center text-sm text-black/30">
        제출 후 수정이 필요하면 담당자에게 연락해 주세요
      </p>
    </div>
  );
}
