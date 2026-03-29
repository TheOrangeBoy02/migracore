import { useState, useCallback, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, MetricCard, ProgressBar } from "@/components/ui/index.ts";
import { mockJobStatus, mockLogs } from "@/lib/mocks/data.ts";
import type { JobStatus, JobLogEntry } from "@/lib/types/index.ts";

// TODO: Use useJobSocket hook when backend is ready
// import { useJobSocket } from "@/hooks/useJobSocket.ts";

function LogLine({ entry }: { entry: JobLogEntry }) {
  const time = new Date(entry.timestamp).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const levelColor = {
    info: "text-emerald-500",
    warn: "text-amber-500",
    error: "text-red-500",
  };

  return (
    <p className="text-xs font-mono leading-relaxed">
      <span className={levelColor[entry.level]}>[{time}]</span>{" "}
      <span className="text-gray-500 dark:text-gray-400">{entry.message}</span>
    </p>
  );
}

export default function ProjectMonitor() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const logContainerRef = useRef<HTMLDivElement>(null);

  // TODO: Replace with real WebSocket data
  const [job, setJob] = useState<JobStatus>(mockJobStatus);
  const [logs, setLogs] = useState<JobLogEntry[]>(mockLogs);

  // Simulate progress for demo
  useEffect(() => {
    if (job.status !== "processing") return;

    const interval = setInterval(() => {
      setJob((prev) => {
        if (prev.progress >= 100) {
          return { ...prev, status: "complete", progress: 100 };
        }
        const next = prev.progress + 1;
        return {
          ...prev,
          progress: next,
          completedChunks: Math.round((next / 100) * prev.totalChunks),
          processedRows: Math.round((next / 100) * prev.totalRows),
          eta: Math.max(0, Math.round(((100 - next) / 100) * 180)),
        };
      });

      setLogs((prev) => [
        {
          timestamp: new Date().toISOString(),
          level: "info" as const,
          message: `Chunk processed - ${Math.round(Math.random() * 50 + 400)} rows`,
        },
        ...prev,
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, [job.status]);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = 0;
    }
  }, [logs]);

  const handleCancel = useCallback(() => {
    // TODO: Call cancelJob API
    setJob((prev) => ({ ...prev, status: "cancelled" }));
  }, []);

  const formatEta = (seconds?: number) => {
    if (!seconds) return "-";
    if (seconds < 60) return `${seconds}s`;
    return `${Math.round(seconds / 60)}m`;
  };

  const formatRows = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
    return String(n);
  };

  const statusLabel: Record<string, string> = {
    queued: "Queued",
    processing: "Processing",
    complete: "Complete",
    failed: "Failed",
    cancelled: "Cancelled",
  };

  const statusColor: Record<string, string> = {
    queued: "text-gray-500",
    processing: "text-purple-600 dark:text-purple-400",
    complete: "text-emerald-600 dark:text-emerald-400",
    failed: "text-red-600 dark:text-red-400",
    cancelled: "text-gray-500",
  };

  return (
    <div>
      <h1 className="text-xl font-semibold">Job monitor</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 mb-6">
        Real-time progress via WebSocket
      </p>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
          <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
          <p className={`text-base font-medium mt-1 ${statusColor[job.status]}`}>
            {statusLabel[job.status]}
          </p>
        </div>
        <MetricCard label="Progress" value={`${job.progress}%`} />
        <MetricCard label="Rows done" value={formatRows(job.processedRows)} />
        <MetricCard label="ETA" value={formatEta(job.eta)} />
      </div>

      {/* Progress bar */}
      <ProgressBar
        value={job.completedChunks}
        max={job.totalChunks}
        label={`Processing chunk ${job.completedChunks}/${job.totalChunks}`}
        sublabel={`${job.processedRows.toLocaleString()} / ${job.totalRows.toLocaleString()} rows`}
        className="mb-5"
      />

      {/* Logs */}
      <Card padding="sm" className="mb-6 overflow-hidden">
        <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
            Live logs
          </p>
        </div>
        <div
          ref={logContainerRef}
          className="p-3 max-h-48 overflow-y-auto bg-gray-50 dark:bg-gray-800/30 space-y-0.5"
        >
          {logs.map((entry, i) => (
            <LogLine key={`${entry.timestamp}-${i}`} entry={entry} />
          ))}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-between">
        <Button variant="secondary" onClick={() => navigate("/projects")}>
          Back to projects
        </Button>
        <div className="flex gap-2">
          {job.status === "processing" && (
            <Button variant="danger" onClick={handleCancel}>
              Cancel job
            </Button>
          )}
          {job.status === "complete" && (
            <Button variant="primary">Download output</Button>
          )}
        </div>
      </div>
    </div>
  );
}
