export interface Project {
  id: string;
  name: string;
  sourceFileType: "csv" | "json" | "xml" | "xlsx";
  status:
    | "draft"
    | "mapping"
    | "transforming"
    | "running"
    | "complete"
    | "failed";
  recordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface DetectedSchema {
  sheets: Sheet[];
}

export interface Sheet {
  name: string;
  rowCount: number;
  columns: Column[];
}

export interface Column {
  name: string;
  inferredType: "INT" | "VARCHAR" | "DATE" | "FLOAT" | "BOOLEAN" | "TEXT";
  sampleValues: string[];
  nullCount: number;
}

export interface FieldMapping {
  id: string;
  sourceColumns: string[];
  targetField: string;
  transformExpression?: string;
  transformType?: "direct" | "concat" | "lookup" | "format" | "custom";
}

export interface TransformRule {
  id: string;
  name: string;
  description: string;
  expression: string;
  sourceFields: string[];
  targetField: string;
  isActive: boolean;
  mode: "visual" | "sql";
}

export interface JobStatus {
  id: string;
  projectId: string;
  status: "queued" | "processing" | "complete" | "failed" | "cancelled";
  progress: number;
  totalChunks: number;
  completedChunks: number;
  totalRows: number;
  processedRows: number;
  skippedRows: number;
  eta?: number;
  startedAt: string;
  completedAt?: string;
}

export interface JobLogEntry {
  timestamp: string;
  level: "info" | "warn" | "error";
  message: string;
}

export interface WebSocketMessage {
  type: "progress" | "log" | "complete" | "error";
  payload: JobStatus | JobLogEntry;
}

export interface SavedView {
  id: string;
  name: string;
  projectId: string;
  mappings: FieldMapping[];
  transforms: TransformRule[];
  rowCount: number;
  createdAt: string;
  lastRunAt?: string;
}

export interface CreateProjectRequest {
  name: string;
}

export interface PreviewResult {
  columns: string[];
  rows: Record<string, string>[];
  totalRows: number;
}

export type ExportFormat = "xlsx" | "csv" | "json" | "db";
