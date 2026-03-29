import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Shell } from "@/components/layout/Shell.tsx";
import { Skeleton } from "@/components/ui/Skeleton.tsx";

const Login = lazy(() => import("@/pages/auth/Login.tsx"));
const Register = lazy(() => import("@/pages/auth/Register.tsx"));
const ProjectList = lazy(() => import("@/pages/projects/ProjectList.tsx"));
const ProjectNew = lazy(() => import("@/pages/projects/ProjectNew.tsx"));
const ProjectMapping = lazy(() => import("@/pages/projects/ProjectMapping.tsx"));
const ProjectTransform = lazy(() => import("@/pages/projects/ProjectTransform.tsx"));
const ProjectOutput = lazy(() => import("@/pages/projects/ProjectOutput.tsx"));
const ProjectMonitor = lazy(() => import("@/pages/projects/ProjectMonitor.tsx"));

function PageLoader() {
  return (
    <div className="space-y-4 p-8">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="h-4 w-72" />
      <div className="grid grid-cols-4 gap-3 mt-6">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    </div>
  );
}

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <Lazy>
        <Login />
      </Lazy>
    ),
  },
  {
    path: "/register",
    element: (
      <Lazy>
        <Register />
      </Lazy>
    ),
  },
  {
    path: "/",
    element: <Shell />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      {
        path: "projects",
        element: (
          <Lazy>
            <ProjectList />
          </Lazy>
        ),
      },
      {
        path: "projects/new",
        element: (
          <Lazy>
            <ProjectNew />
          </Lazy>
        ),
      },
      {
        path: "projects/:projectId/mapping",
        element: (
          <Lazy>
            <ProjectMapping />
          </Lazy>
        ),
      },
      {
        path: "projects/:projectId/transform",
        element: (
          <Lazy>
            <ProjectTransform />
          </Lazy>
        ),
      },
      {
        path: "projects/:projectId/output",
        element: (
          <Lazy>
            <ProjectOutput />
          </Lazy>
        ),
      },
      {
        path: "projects/:projectId/monitor",
        element: (
          <Lazy>
            <ProjectMonitor />
          </Lazy>
        ),
      },
    ],
  },
]);
