import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Badge } from "@/components/ui/index.ts";
import { mockTransforms } from "@/lib/mocks/data.ts";
import type { TransformRule } from "@/lib/types/index.ts";

type EditorMode = "visual" | "sql";

const sampleSql = `SELECT employee_id, full_name, department
FROM transformed_employees
WHERE department IS NOT NULL;`;

export default function ProjectTransform() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const [mode, setMode] = useState<EditorMode>("visual");
  const [transforms] = useState<TransformRule[]>(mockTransforms);
  const [sqlValue, setSqlValue] = useState(sampleSql);

  return (
    <div>
      <h1 className="text-xl font-semibold">Transform rules</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 mb-4">
        Define how data gets transformed during migration
      </p>

      {/* Mode toggle */}
      <div className="flex gap-2 mb-5">
        {(["visual", "sql"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer capitalize ${
              mode === m
                ? "bg-purple-600 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {m === "visual" ? "Visual editor" : "SQL mode"}
          </button>
        ))}
      </div>

      {/* Visual editor */}
      {mode === "visual" && (
        <div className="space-y-2 mb-6">
          {transforms.map((rule) => (
            <Card key={rule.id}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {rule.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {rule.description}
                  </p>
                </div>
                <Badge variant={rule.isActive ? "success" : "neutral"}>
                  {rule.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
              <code className="text-xs font-mono text-gray-500 dark:text-gray-400 block bg-gray-50 dark:bg-gray-800/50 rounded px-3 py-2">
                {rule.expression}
              </code>
            </Card>
          ))}

          {transforms.length === 0 && (
            <div className="text-center py-12 text-sm text-gray-400">
              No transform rules defined yet.
            </div>
          )}
        </div>
      )}

      {/* SQL editor */}
      {mode === "sql" && (
        <div className="mb-6">
          <Card className="bg-gray-50 dark:bg-gray-800/50 border-0">
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
              SQL mode (for technical users)
            </p>
            <textarea
              value={sqlValue}
              onChange={(e) => setSqlValue(e.target.value)}
              rows={8}
              spellCheck={false}
              className="w-full px-3 py-2.5 text-xs font-mono rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-y"
            />
          </Card>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between">
        <Button
          variant="secondary"
          onClick={() => navigate(`/projects/${projectId}/mapping`)}
        >
          Back
        </Button>
        <div className="flex gap-2">
          <Button variant="secondary">Preview results</Button>
          <Button
            variant="primary"
            onClick={() => navigate(`/projects/${projectId}/output`)}
          >
            Configure output
          </Button>
        </div>
      </div>
    </div>
  );
}
