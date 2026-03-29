import { useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card } from "@/components/ui/index.ts";
import { mockViews } from "@/lib/mocks/data.ts";
import type { ExportFormat, SavedView } from "@/lib/types/index.ts";

const formats: { value: ExportFormat; label: string; ext: string }[] = [
  { value: "xlsx", label: "Excel", ext: ".xlsx" },
  { value: "csv", label: "CSV", ext: ".csv" },
  { value: "json", label: "JSON", ext: ".json" },
  { value: "db", label: "Database", ext: "DB" },
];

export default function ProjectOutput() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>("xlsx");
  const [viewName, setViewName] = useState("");
  const [views] = useState<SavedView[]>(mockViews);

  const handleSaveView = useCallback(() => {
    if (!viewName.trim()) return;
    // TODO: Call saveView API
    alert(`View "${viewName}" saved (mock)`);
    setViewName("");
  }, [viewName]);

  const handleRunMigration = useCallback(() => {
    // TODO: Call startJob API
    navigate(`/projects/${projectId}/monitor`);
  }, [navigate, projectId]);

  return (
    <div>
      <h1 className="text-xl font-semibold">Output configuration</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 mb-6">
        Choose your export format and destination
      </p>

      {/* Format selector */}
      <Card className="mb-4">
        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-3">
          Export format
        </label>
        <div className="grid grid-cols-4 gap-2">
          {formats.map((fmt) => (
            <button
              key={fmt.value}
              onClick={() => setSelectedFormat(fmt.value)}
              className={`py-3 rounded-lg text-center transition-all cursor-pointer ${
                selectedFormat === fmt.value
                  ? "ring-2 ring-purple-600 bg-purple-50 dark:bg-purple-900/20"
                  : "border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
              }`}
            >
              <p className="text-base font-medium text-gray-900 dark:text-gray-100">
                {fmt.ext}
              </p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">
                {fmt.label}
              </p>
            </button>
          ))}
        </div>
      </Card>

      {/* Save as view */}
      <Card className="mb-4">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
          Save as view
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          Views are saved query results you can re-run later
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={viewName}
            onChange={(e) => setViewName(e.target.value)}
            placeholder="View name, e.g. active_employees_2026"
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <Button variant="secondary" onClick={handleSaveView} disabled={!viewName.trim()}>
            Save view
          </Button>
        </div>
      </Card>

      {/* Saved views list */}
      {views.length > 0 && (
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 mb-6">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
            Saved views
          </p>
          <div className="space-y-1">
            {views.map((view) => (
              <div
                key={view.id}
                className="flex items-center justify-between py-1.5 text-sm"
              >
                <span className="font-mono text-xs text-gray-700 dark:text-gray-300">
                  {view.name}
                </span>
                <span className="text-xs text-gray-400">
                  {view.rowCount.toLocaleString()} rows
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between">
        <Button
          variant="secondary"
          onClick={() => navigate(`/projects/${projectId}/transform`)}
        >
          Back
        </Button>
        <Button variant="primary" onClick={handleRunMigration}>
          Run migration
        </Button>
      </div>
    </div>
  );
}
