import { Link } from "react-router-dom";
import { Button, Card, Badge, MetricCard, SkeletonCard, SkeletonTable } from "@/components/ui/index.ts";
import { mockProjects } from "@/lib/mocks/data.ts";

// TODO: Replace with Tanstack Query once backend is ready
// import { useQuery } from "@tanstack/react-query";
// import { getProjects } from "@/lib/api/index.ts";

const statusBadge: Record<string, { variant: "success" | "warning" | "danger" | "info" | "neutral"; label: string }> = {
  draft: { variant: "warning", label: "Draft" },
  mapping: { variant: "info", label: "Mapping" },
  transforming: { variant: "info", label: "Transforming" },
  running: { variant: "info", label: "Running" },
  complete: { variant: "success", label: "Complete" },
  failed: { variant: "danger", label: "Failed" },
};

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? "s" : ""} ago`;
  return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? "s" : ""} ago`;
}

export default function ProjectList() {
  // Mock loading state - swap for real query
  const isLoading = false;
  const projects = mockProjects;

  const activeJobs = projects.filter((p) => p.status === "running").length;
  const totalRecords = projects.reduce((sum, p) => sum + p.recordCount, 0);

  if (isLoading) {
    return (
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <SkeletonTable rows={3} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Projects</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage your data migration jobs
          </p>
        </div>
        <Link to="/projects/new">
          <Button variant="primary">+ New project</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <MetricCard label="Total projects" value={projects.length} />
        <MetricCard label="Active jobs" value={activeJobs} />
        <MetricCard label="Records processed" value={formatNumber(totalRecords)} />
        <MetricCard label="Saved views" value={8} />
      </div>

      <Card padding="sm" className="overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_80px] px-4 py-2.5 text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500 border-b border-gray-100 dark:border-gray-800">
          <span>Project</span>
          <span>Source</span>
          <span>Status</span>
          <span>Records</span>
          <span />
        </div>

        {projects.map((project) => {
          const badge = statusBadge[project.status];
          return (
            <div
              key={project.id}
              className="grid grid-cols-[2fr_1fr_1fr_1fr_80px] px-4 py-3 items-center text-sm border-b border-gray-50 dark:border-gray-800/50 last:border-b-0 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
            >
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {project.name}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  Created {timeAgo(project.createdAt)}
                </p>
              </div>
              <span className="text-gray-500 dark:text-gray-400">
                .{project.sourceFileType}
              </span>
              <span>
                <Badge variant={badge.variant}>{badge.label}</Badge>
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {formatNumber(project.recordCount)}
              </span>
              <Link to={`/projects/${project.id}/mapping`}>
                <Button size="sm" variant="ghost">
                  View
                </Button>
              </Link>
            </div>
          );
        })}

        {projects.length === 0 && (
          <div className="px-4 py-12 text-center text-sm text-gray-400">
            No projects yet. Create one to get started.
          </div>
        )}
      </Card>
    </div>
  );
}
