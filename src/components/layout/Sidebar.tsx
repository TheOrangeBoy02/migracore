import { NavLink } from "react-router-dom";
import { clsx } from "clsx";

const navItems = [
  { to: "/projects", label: "Projects", icon: "grid" },
];

const projectSteps = [
  { to: "mapping", label: "Field mapping", icon: "arrow-right-left" },
  { to: "transform", label: "Transform", icon: "wand" },
  { to: "output", label: "Output", icon: "download" },
  { to: "monitor", label: "Monitor", icon: "activity" },
];

function NavIcon({ icon }: { icon: string }) {
  const icons: Record<string, string> = {
    grid: "M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z",
    "arrow-right-left":
      "M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5",
    wand: "M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59",
    download:
      "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12M12 16.5V3",
    activity:
      "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  };

  return (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={icons[icon] ?? ""} />
    </svg>
  );
}

interface SidebarProps {
  projectId?: string;
}

export function Sidebar({ projectId }: SidebarProps) {
  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-sm font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
          DataMigrate
        </h1>
      </div>

      <nav className="p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800",
              )
            }
          >
            <NavIcon icon={item.icon} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {projectId && (
        <>
          <div className="px-4 pt-4 pb-2">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 font-medium">
              Pipeline steps
            </p>
          </div>
          <nav className="px-3 space-y-1">
            {projectSteps.map((step) => (
              <NavLink
                key={step.to}
                to={`/projects/${projectId}/${step.to}`}
                className={({ isActive }) =>
                  clsx(
                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                    isActive
                      ? "bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800",
                  )
                }
              >
                <NavIcon icon={step.icon} />
                {step.label}
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </aside>
  );
}
