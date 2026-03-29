import { create } from "zustand";
import type { DetectedSchema } from "@/lib/types/index.ts";

interface ProjectStore {
  currentProjectId: string | null;
  uploadProgress: number;
  detectedSchema: DetectedSchema | null;
  activeSheetIndex: number;

  setCurrentProject: (id: string | null) => void;
  setUploadProgress: (progress: number) => void;
  setDetectedSchema: (schema: DetectedSchema | null) => void;
  setActiveSheetIndex: (index: number) => void;
  reset: () => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  currentProjectId: null,
  uploadProgress: 0,
  detectedSchema: null,
  activeSheetIndex: 0,

  setCurrentProject: (id) => set({ currentProjectId: id }),
  setUploadProgress: (progress) => set({ uploadProgress: progress }),
  setDetectedSchema: (schema) => set({ detectedSchema: schema }),
  setActiveSheetIndex: (index) => set({ activeSheetIndex: index }),
  reset: () =>
    set({
      currentProjectId: null,
      uploadProgress: 0,
      detectedSchema: null,
      activeSheetIndex: 0,
    }),
}));
