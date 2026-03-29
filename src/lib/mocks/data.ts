import type {
  Project,
  DetectedSchema,
  FieldMapping,
  TransformRule,
  JobStatus,
  JobLogEntry,
  SavedView,
} from "@/lib/types/index.ts";

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "EGENCO canteen migration",
    sourceFileType: "xlsx",
    status: "complete",
    recordCount: 45200,
    createdAt: "2026-03-26T08:00:00Z",
    updatedAt: "2026-03-26T12:30:00Z",
  },
  {
    id: "proj-2",
    name: "PressCane ethanol tracking",
    sourceFileType: "csv",
    status: "running",
    recordCount: 1200000,
    createdAt: "2026-03-21T10:00:00Z",
    updatedAt: "2026-03-28T09:15:00Z",
  },
  {
    id: "proj-3",
    name: "CK Cold Storage inventory",
    sourceFileType: "json",
    status: "draft",
    recordCount: 0,
    createdAt: "2026-03-19T14:00:00Z",
    updatedAt: "2026-03-19T14:00:00Z",
  },
];

export const mockSchema: DetectedSchema = {
  sheets: [
    {
      name: "Employees",
      rowCount: 2400,
      columns: [
        {
          name: "emp_id",
          inferredType: "INT",
          sampleValues: ["1001", "1002", "1003"],
          nullCount: 0,
        },
        {
          name: "first_name",
          inferredType: "VARCHAR",
          sampleValues: ["John", "Jane", "Robert"],
          nullCount: 0,
        },
        {
          name: "last_name",
          inferredType: "VARCHAR",
          sampleValues: ["Banda", "Phiri", "Mwale"],
          nullCount: 0,
        },
        {
          name: "dept_code",
          inferredType: "VARCHAR",
          sampleValues: ["ENG", "OPS", "FIN"],
          nullCount: 12,
        },
        {
          name: "hire_date",
          inferredType: "DATE",
          sampleValues: ["2019-03-15", "2020-07-01", "2018-11-22"],
          nullCount: 0,
        },
      ],
    },
    {
      name: "Transactions",
      rowCount: 42800,
      columns: [
        {
          name: "txn_id",
          inferredType: "INT",
          sampleValues: ["50001", "50002", "50003"],
          nullCount: 0,
        },
        {
          name: "emp_id",
          inferredType: "INT",
          sampleValues: ["1001", "1045", "1102"],
          nullCount: 0,
        },
        {
          name: "amount",
          inferredType: "FLOAT",
          sampleValues: ["2500.00", "1800.50", "3200.00"],
          nullCount: 0,
        },
        {
          name: "txn_date",
          inferredType: "DATE",
          sampleValues: ["2026-03-01", "2026-03-02", "2026-03-03"],
          nullCount: 0,
        },
      ],
    },
    {
      name: "Menu Items",
      rowCount: 156,
      columns: [
        {
          name: "item_id",
          inferredType: "INT",
          sampleValues: ["1", "2", "3"],
          nullCount: 0,
        },
        {
          name: "item_name",
          inferredType: "VARCHAR",
          sampleValues: ["Nsima & Chicken", "Rice & Beans", "Tea"],
          nullCount: 0,
        },
        {
          name: "price",
          inferredType: "FLOAT",
          sampleValues: ["1500", "1200", "300"],
          nullCount: 0,
        },
      ],
    },
  ],
};

export const mockMappings: FieldMapping[] = [
  {
    id: "map-1",
    sourceColumns: ["emp_id"],
    targetField: "employee_id",
    transformType: "direct",
  },
  {
    id: "map-2",
    sourceColumns: ["first_name"],
    targetField: "given_name",
    transformType: "direct",
  },
  {
    id: "map-3",
    sourceColumns: ["first_name", "last_name"],
    targetField: "full_name",
    transformExpression: "CONCAT(first_name, ' ', last_name)",
    transformType: "concat",
  },
  {
    id: "map-4",
    sourceColumns: ["dept_code"],
    targetField: "department",
    transformExpression: "LOOKUP(dept_code, department_map, 'name')",
    transformType: "lookup",
  },
  {
    id: "map-5",
    sourceColumns: ["hire_date"],
    targetField: "start_date",
    transformExpression: "DATE_FORMAT(hire_date, 'YYYY-MM-DD')",
    transformType: "format",
  },
];

export const mockTransforms: TransformRule[] = [
  {
    id: "tf-1",
    name: "Concatenate names",
    description: "first_name + last_name -> full_name",
    expression: "CONCAT(first_name, ' ', last_name)",
    sourceFields: ["first_name", "last_name"],
    targetField: "full_name",
    isActive: true,
    mode: "visual",
  },
  {
    id: "tf-2",
    name: "Map department codes",
    description: "dept_code -> department (lookup table)",
    expression: "LOOKUP(dept_code, department_map, 'name')",
    sourceFields: ["dept_code"],
    targetField: "department",
    isActive: true,
    mode: "visual",
  },
  {
    id: "tf-3",
    name: "Format dates",
    description: "hire_date -> start_date (ISO 8601)",
    expression: "DATE_FORMAT(hire_date, 'YYYY-MM-DD')",
    sourceFields: ["hire_date"],
    targetField: "start_date",
    isActive: true,
    mode: "visual",
  },
];

export const mockJobStatus: JobStatus = {
  id: "job-1",
  projectId: "proj-2",
  status: "processing",
  progress: 73,
  totalChunks: 100,
  completedChunks: 73,
  totalRows: 45200,
  processedRows: 33044,
  skippedRows: 3,
  eta: 120,
  startedAt: "2026-03-28T14:15:00Z",
};

export const mockLogs: JobLogEntry[] = [
  {
    timestamp: "2026-03-28T14:23:01Z",
    level: "info",
    message: "Chunk 73 ingested - 450 rows",
  },
  {
    timestamp: "2026-03-28T14:23:00Z",
    level: "info",
    message: "Transform complete - 450 rows mapped",
  },
  {
    timestamp: "2026-03-28T14:22:58Z",
    level: "warn",
    message: "3 rows skipped - null dept_code",
  },
  {
    timestamp: "2026-03-28T14:22:55Z",
    level: "info",
    message: "Chunk 72 written to output",
  },
  {
    timestamp: "2026-03-28T14:22:52Z",
    level: "info",
    message: "Chunk 72 ingested - 450 rows",
  },
  {
    timestamp: "2026-03-28T14:22:50Z",
    level: "info",
    message: "Transform complete - 450 rows mapped",
  },
];

export const mockViews: SavedView[] = [
  {
    id: "view-1",
    name: "active_employees_q1",
    projectId: "proj-1",
    mappings: mockMappings,
    transforms: mockTransforms,
    rowCount: 2180,
    createdAt: "2026-03-20T10:00:00Z",
    lastRunAt: "2026-03-27T08:00:00Z",
  },
  {
    id: "view-2",
    name: "transactions_march",
    projectId: "proj-1",
    mappings: mockMappings,
    transforms: mockTransforms,
    rowCount: 12450,
    createdAt: "2026-03-22T14:00:00Z",
    lastRunAt: "2026-03-28T06:00:00Z",
  },
];
