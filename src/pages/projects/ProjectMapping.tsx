import { useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Button, Card, Badge } from "@/components/ui/index.ts";
import { mockSchema, mockMappings } from "@/lib/mocks/data.ts";
import type { FieldMapping, Column } from "@/lib/types/index.ts";

function SourceColumn({ column }: { column: Column }) {
  return (
    <div className="flex items-center justify-between px-3 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm cursor-grab active:cursor-grabbing hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
      <span className="text-gray-900 dark:text-gray-100 font-mono text-xs">
        {column.name}
      </span>
      <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase">
        {column.inferredType}
      </span>
    </div>
  );
}

function TargetField({ mapping }: { mapping: FieldMapping }) {
  const hasTransform = mapping.transformType && mapping.transformType !== "direct";

  return (
    <div className="flex items-center justify-between px-3 py-2.5 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg text-sm">
      <span className="text-purple-800 dark:text-purple-300 font-mono text-xs">
        {mapping.targetField}
      </span>
      {hasTransform && (
        <span className="text-[9px] bg-purple-600 text-white px-1.5 py-0.5 rounded-full uppercase font-medium">
          {mapping.transformType}
        </span>
      )}
    </div>
  );
}

export default function ProjectMapping() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  // TODO: Replace with Tanstack Query
  const schema = mockSchema;
  const [mappings, setMappings] = useState<FieldMapping[]>(mockMappings);
  const [activeSheet, setActiveSheet] = useState(0);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const currentSheet = schema.sheets[activeSheet];

  const handleDragEnd = useCallback((_event: DragEndEvent) => {
    // TODO: Implement drag-to-map logic
    // When a source column is dropped on a target zone,
    // create or update the mapping
  }, []);

  const handleAddTarget = useCallback(() => {
    const name = prompt("Target field name:");
    if (!name) return;

    const newMapping: FieldMapping = {
      id: `map-${Date.now()}`,
      sourceColumns: [],
      targetField: name,
      transformType: "direct",
    };
    setMappings((prev) => [...prev, newMapping]);
  }, []);

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div>
        <h1 className="text-xl font-semibold">Field mapping</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 mb-4">
          Map source columns to target fields. Drag to connect.
        </p>

        {/* Sheet tabs */}
        <div className="flex gap-2 mb-5">
          {schema.sheets.map((sheet, i) => (
            <button
              key={sheet.name}
              onClick={() => setActiveSheet(i)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                i === activeSheet
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {sheet.name}
            </button>
          ))}
        </div>

        {/* Mapping columns */}
        <div className="grid grid-cols-[1fr_40px_1fr] gap-0 items-start">
          {/* Source */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 font-medium">
              Source columns
            </p>
            <div className="space-y-1.5">
              {currentSheet?.columns.map((col) => (
                <SourceColumn key={col.name} column={col} />
              ))}
            </div>
          </div>

          {/* Arrows */}
          <div className="flex flex-col items-center pt-7 gap-1.5">
            {mappings.slice(0, currentSheet?.columns.length ?? 0).map((m) => (
              <div
                key={m.id}
                className={`h-[38px] flex items-center text-sm ${
                  m.transformType !== "direct"
                    ? "text-purple-500"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {m.transformType !== "direct" ? "\u21AA" : "\u2192"}
              </div>
            ))}
          </div>

          {/* Target */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 font-medium">
              Target fields
            </p>
            <div className="space-y-1.5">
              {mappings.map((mapping) => (
                <TargetField key={mapping.id} mapping={mapping} />
              ))}
            </div>
          </div>
        </div>

        {/* Transform detail */}
        {mappings.some((m) => m.transformExpression) && (
          <Card className="mt-4 bg-gray-50 dark:bg-gray-800/50 border-0">
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Active transforms
            </p>
            {mappings
              .filter((m) => m.transformExpression)
              .map((m) => (
                <div key={m.id} className="flex items-center gap-2 mb-1.5 last:mb-0">
                  <Badge variant="info">{m.transformType}</Badge>
                  <code className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    {m.transformExpression}
                  </code>
                </div>
              ))}
          </Card>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center mt-6">
          <Button variant="secondary" onClick={() => navigate(`/projects/${projectId}`)}>
            Back
          </Button>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleAddTarget}>
              + Add target field
            </Button>
            <Button
              variant="primary"
              onClick={() => navigate(`/projects/${projectId}/transform`)}
            >
              Configure transforms
            </Button>
          </div>
        </div>
      </div>
    </DndContext>
  );
}
