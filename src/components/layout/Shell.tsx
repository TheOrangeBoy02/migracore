import { Outlet, useParams } from "react-router-dom";
import { Sidebar } from "./Sidebar.tsx";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary.tsx";

export function Shell() {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="flex h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Sidebar projectId={projectId} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-6 lg:p-8">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </div>
      </main>
    </div>
  );
}
