import { fetchClient } from "./client.ts";
import type {
  Project,
  CreateProjectRequest,
  DetectedSchema,
  FieldMapping,
  TransformRule,
  PreviewResult,
  JobStatus,
  SavedView,
} from "@/lib/types/index.ts";

// --- Projects ---

export function getProjects(): Promise<Project[]> {
  return fetchClient<Project[]>("/projects");
}

export function getProject(id: string): Promise<Project> {
  return fetchClient<Project>(`/projects/${id}`);
}

export function createProject(data: CreateProjectRequest): Promise<Project> {
  return fetchClient<Project>("/projects", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function deleteProject(id: string): Promise<void> {
  return fetchClient<void>(`/projects/${id}`, { method: "DELETE" });
}

// --- File Upload ---

export function uploadFile(
  projectId: string,
  file: File,
  onProgress?: (percent: number) => void,
): Promise<{ fileId: string }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `/api/projects/${projectId}/upload`);

    const token = localStorage.getItem("auth_token");
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    if (onProgress) {
      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      });
    }

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText) as { fileId: string });
      } else {
        reject(new Error(`Upload failed: ${xhr.status}`));
      }
    });

    xhr.addEventListener("error", () => reject(new Error("Upload failed")));

    const formData = new FormData();
    formData.append("file", file);
    xhr.send(formData);
  });
}

export function getSchema(projectId: string): Promise<DetectedSchema> {
  return fetchClient<DetectedSchema>(`/projects/${projectId}/schema`);
}

// --- Mappings ---

export function getMappings(projectId: string): Promise<FieldMapping[]> {
  return fetchClient<FieldMapping[]>(`/projects/${projectId}/mappings`);
}

export function saveMappings(
  projectId: string,
  mappings: FieldMapping[],
): Promise<FieldMapping[]> {
  return fetchClient<FieldMapping[]>(`/projects/${projectId}/mappings`, {
    method: "PUT",
    body: JSON.stringify(mappings),
  });
}

// --- Transforms ---

export function getTransforms(projectId: string): Promise<TransformRule[]> {
  return fetchClient<TransformRule[]>(`/projects/${projectId}/transforms`);
}

export function saveTransforms(
  projectId: string,
  transforms: TransformRule[],
): Promise<TransformRule[]> {
  return fetchClient<TransformRule[]>(`/projects/${projectId}/transforms`, {
    method: "PUT",
    body: JSON.stringify(transforms),
  });
}

export function previewTransform(
  projectId: string,
): Promise<PreviewResult> {
  return fetchClient<PreviewResult>(`/projects/${projectId}/preview`, {
    method: "POST",
  });
}

// --- Jobs ---

export function startJob(projectId: string): Promise<JobStatus> {
  return fetchClient<JobStatus>(`/projects/${projectId}/jobs`, {
    method: "POST",
  });
}

export function getJobStatus(
  projectId: string,
  jobId: string,
): Promise<JobStatus> {
  return fetchClient<JobStatus>(`/projects/${projectId}/jobs/${jobId}`);
}

export function cancelJob(projectId: string, jobId: string): Promise<void> {
  return fetchClient<void>(`/projects/${projectId}/jobs/${jobId}`, {
    method: "DELETE",
  });
}

export function downloadOutput(projectId: string, jobId: string): void {
  const token = localStorage.getItem("auth_token");
  const url = `/api/projects/${projectId}/jobs/${jobId}/download`;
  const a = document.createElement("a");
  a.href = token ? `${url}?token=${token}` : url;
  a.download = "";
  a.click();
}

// --- Views ---

export function getViews(projectId: string): Promise<SavedView[]> {
  return fetchClient<SavedView[]>(`/projects/${projectId}/views`);
}

export function saveView(
  projectId: string,
  name: string,
): Promise<SavedView> {
  return fetchClient<SavedView>(`/projects/${projectId}/views`, {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function deleteView(
  projectId: string,
  viewId: string,
): Promise<void> {
  return fetchClient<void>(`/projects/${projectId}/views/${viewId}`, {
    method: "DELETE",
  });
}

export function runView(
  projectId: string,
  viewId: string,
): Promise<PreviewResult> {
  return fetchClient<PreviewResult>(
    `/projects/${projectId}/views/${viewId}/run`,
    { method: "POST" },
  );
}
