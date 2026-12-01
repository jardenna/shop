import { useEffect, useRef, useState } from 'react';
import type { ChangeInputType } from '../shared/types';
import { allowedExtensions, maxFileSize } from '../utils/utils';

export interface ValidatedFile {
  file: File;
  id: string;
  name: string;
  size: string;
  url: string;
  reason?: 'invalidFileType' | 'fileTooLarge';
}

export function useFileUpload() {
  const [filesData, setFilesData] = useState<File[]>([]);
  const [previewData, setPreviewData] = useState<ValidatedFile[]>([]);

  const objectUrlsRef = useRef(new Set<string>());

  useEffect(
    () => () => {
      objectUrlsRef.current.forEach((objectUrl) => {
        URL.revokeObjectURL(objectUrl);
      });

      objectUrlsRef.current.clear();
    },
    [],
  );

  const onFileChange = (event: ChangeInputType) => {
    const selectedFiles = event.target.files;

    if (!selectedFiles) {
      return;
    }

    const newFiles = Array.from(selectedFiles);

    const validatedResults: ValidatedFile[] = newFiles.map((file) => {
      const fileExtension = file.name
        .substring(file.name.lastIndexOf('.') + 1)
        .toLowerCase();

      const isValidExt = allowedExtensions.includes(fileExtension);
      const isValidSize = file.size <= maxFileSize;

      let reason: ValidatedFile['reason'];

      if (!isValidExt) {
        reason = 'invalidFileType';
      } else if (!isValidSize) {
        reason = 'fileTooLarge';
      }

      const objectUrl = URL.createObjectURL(file);

      objectUrlsRef.current.add(objectUrl);

      return {
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: `${Math.round(file.size / 1000)} KB`,
        url: objectUrl,
        reason,
      };
    });

    setFilesData((previous) => [...previous, ...newFiles]);
    setPreviewData((previous) => [...previous, ...validatedResults]);
  };

  const removePreviewImage = (fileId: string) => {
    const selectedPreview = previewData.find(
      (preview) => preview.id === fileId,
    );

    if (!selectedPreview) {
      return;
    }

    URL.revokeObjectURL(selectedPreview.url);
    objectUrlsRef.current.delete(selectedPreview.url);

    setFilesData((previous) =>
      previous.filter((file) => file !== selectedPreview.file),
    );

    setPreviewData((previous) =>
      previous.filter((preview) => preview.id !== fileId),
    );
  };

  return {
    filesData,
    previewData,
    onFileChange,
    removePreviewImage,
  };
}
