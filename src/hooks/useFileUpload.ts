import { useState, useCallback } from "react";
import { uploadFile } from "@/lib/api/projects.ts";
import { useProjectStore } from "@/stores/projectStore.ts";

interface UseFileUploadReturn {
  upload: (projectId: string, file: File) => Promise<void>;
  isUploading: boolean;
  progress: number;
  error: string | null;
  reset: () => void;
}

export function useFileUpload(): UseFileUploadReturn {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const setUploadProgress = useProjectStore((s) => s.setUploadProgress);

  const upload = useCallback(
    async (projectId: string, file: File) => {
      setIsUploading(true);
      setProgress(0);
      setError(null);

      try {
        await uploadFile(projectId, file, (percent) => {
          setProgress(percent);
          setUploadProgress(percent);
        });
        setProgress(100);
        setUploadProgress(100);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Upload failed";
        setError(message);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [setUploadProgress],
  );

  const reset = useCallback(() => {
    setIsUploading(false);
    setProgress(0);
    setError(null);
  }, []);

  return { upload, isUploading, progress, error, reset };
}
