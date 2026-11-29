"use client";

import {useCallback, useEffect, useRef, useState} from "react";

export default function useImagePreview() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFile(event.target.files?.[0] ?? null);
    },
    [],
  );

  const resetPreview = useCallback(() => {
    setFile(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, []);

  return {
    previewUrl,
    inputRef,
    handleFileChange,
    resetPreview,
  };
}
