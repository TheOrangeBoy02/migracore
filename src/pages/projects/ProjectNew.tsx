import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Badge, ProgressBar } from "@/components/ui/index.ts";
import { useProjectStore } from "@/stores/projectStore.ts";
import { mockSchema } from "@/lib/mocks/data.ts";
import type { DetectedSchema } from "@/lib/types/index.ts";

const ACCEPTED_TYPES = [
  "text/csv",
  "application/json",
  "text/xml",
  "application/xml",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const ACCEPTED_EXTENSIONS = [".csv", ".json", ".xml", ".xlsx"];

function getFileExtension(name: string): string {
  return name.slice(name.lastIndexOf(".")).toLowerCase();
}

export default function ProjectNew() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [projectName, setProjectName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [schema, setSchema] = useState<DetectedSchema | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const setDetectedSchema = useProjectStore((s) => s.setDetectedSchema);

  const handleFile = useCallback((file: File) => {
    const ext = getFileExtension(file.name);
    if (!ACCEPTED_EXTENSIONS.includes(ext)) {
      alert(`Unsupported file type: ${ext}. Use .csv, .json, .xml, or .xlsx`);
      return;
    }
    setSelectedFile(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleUploadAndDetect = useCallback(async () => {
    if (!selectedFile || !projectName.trim()) return;

    setIsUploading(true);
    setUploadProgress(0);

    // TODO: Replace with real API calls
    // const project = await createProject({ name: projectName });
    // await uploadFile(project.id, selectedFile, setUploadProgress);
    // const detectedSchema = await getSchema(project.id);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 100));
      setUploadProgress(i);
    }

    // Use mock schema
    setSchema(mockSchema);
    setDetectedSchema(mockSchema);
    setIsUploading(false);
  }, [selectedFile, projectName, setDetectedSchema]);

  const handleContinue = useCallback(() => {
    // TODO: Use real project ID from API response
    navigate("/projects/proj-1/mapping");
  }, [navigate]);

  return (
    <div>
      <h1 className="text-xl font-semibold">New project</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 mb-6">
        Upload your source data to begin the migration
      </p>

      {/* Project name */}
      <Card className="mb-4">
        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5">
          Project name
        </label>
        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="e.g. EGENCO staff canteen migration"
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </Card>

      {/* Drop zone */}
      {!selectedFile && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors mb-4 ${
            dragOver
              ? "border-purple-400 bg-purple-50/50 dark:bg-purple-900/10"
              : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600"
          }`}
        >
          <div className="text-3xl text-gray-400 mb-2">&uarr;</div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Drop files here or click to browse
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Supports CSV, JSON, XML, XLSX up to 500MB
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
            className="hidden"
          />
        </div>
      )}

      {/* Selected file */}
      {selectedFile && (
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {getFileExtension(selectedFile.name)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                </p>
              </div>
            </div>
            {!isUploading && !schema && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSelectedFile(null);
                  setSchema(null);
                }}
              >
                Remove
              </Button>
            )}
            {schema && <Badge variant="success">Uploaded</Badge>}
          </div>

          {isUploading && (
            <div className="mt-3">
              <ProgressBar
                value={uploadProgress}
                label="Uploading..."
                sublabel={`${uploadProgress}%`}
              />
            </div>
          )}
        </Card>
      )}

      {/* Detected sheets */}
      {schema && (
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 mb-6">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
            Detected sheets
          </p>
          <div className="flex flex-wrap gap-2">
            {schema.sheets.map((sheet) => (
              <span
                key={sheet.name}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full text-xs text-gray-700 dark:text-gray-300"
              >
                {sheet.name} ({sheet.rowCount.toLocaleString()} rows)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={() => navigate("/projects")}>
          Cancel
        </Button>
        {!schema ? (
          <Button
            variant="primary"
            disabled={!selectedFile || !projectName.trim() || isUploading}
            onClick={handleUploadAndDetect}
          >
            {isUploading ? "Uploading..." : "Upload & detect columns"}
          </Button>
        ) : (
          <Button variant="primary" onClick={handleContinue}>
            Continue to mapping
          </Button>
        )}
      </div>
    </div>
  );
}
