'use client';

import { useState, useCallback } from 'react';
import { readFileAsDataUrl, formatFileSize, FILE_SIZE_WARNING } from '@/lib/file-utils';
import type { FileHandle } from '@/types/case';
import UploadCloudIcon from '@/shared/icons/UploadCloudIcon';

interface FileDropZoneProps {
  onFileSelect: (file: FileHandle) => void;
  currentFile?: FileHandle;
}

export default function FileDropZone({ onFileSelect, currentFile }: FileDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [warning, setWarning] = useState('');

  const handleFile = useCallback(
    async (file: File) => {
      setWarning('');
      if (file.size > FILE_SIZE_WARNING) {
        setWarning(`파일 크기가 큽니다 (${formatFileSize(file.size)}). localStorage 저장 시 문제가 발생할 수 있습니다.`);
      }
      const handle = await readFileAsDataUrl(file);
      onFileSelect(handle);
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (currentFile) {
    return (
      <div className="rounded-lg border border-primary/20 bg-primary-light/20 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-primary-dark">{currentFile.name}</p>
            <p className="text-xs text-black/40">{formatFileSize(currentFile.size)}</p>
          </div>
          <label className="cursor-pointer rounded-lg border border-black/10 px-3 py-1.5 text-xs font-medium text-black/60 hover:bg-black/5">
            변경
            <input type="file" className="hidden" onChange={handleInputChange} />
          </label>
        </div>
        {currentFile.type.startsWith('image/') && (
          <img
            src={currentFile.dataUrl}
            alt={currentFile.name}
            className="mt-3 max-h-48 rounded-lg object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <label
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-colors ${
          isDragging ? 'border-primary bg-primary-light/30' : 'border-black/10 hover:border-primary/40 hover:bg-black/2'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <UploadCloudIcon />
        <p className="mt-3 text-sm font-medium text-black/60">
          파일을 드래그하거나 <span className="text-primary">클릭하여 업로드</span>
        </p>
        <p className="mt-1 text-xs text-black/30">PDF, JPG, PNG (최대 10MB)</p>
        <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={handleInputChange} />
      </label>
      {warning && <p className="mt-2 text-xs text-amber-600">{warning}</p>}
    </div>
  );
}
