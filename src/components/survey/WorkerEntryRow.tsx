import type { WorkerEntry } from "@/types/survey";

interface WorkerEntryRowProps {
  entry: WorkerEntry;
  index: number;
  disabled: boolean;
  canRemove: boolean;
  onChange: (id: string, field: keyof Omit<WorkerEntry, "id">, value: string) => void;
  onRemove: (id: string) => void;
}

export function WorkerEntryRow({
  entry,
  index,
  disabled,
  canRemove,
  onChange,
  onRemove,
}: WorkerEntryRowProps) {
  const inputClass = disabled
    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
    : "border-slate-300 bg-white text-slate-800 hover:border-sky-300 focus:border-sky-400";

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-sky-600">
          工种记录 {index + 1}
        </span>
        {canRemove && !disabled && (
          <button
            type="button"
            onClick={() => onRemove(entry.id)}
            className="text-xs text-slate-500 transition-colors hover:text-red-500"
          >
            删除
          </button>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label
            htmlFor={`workNumber-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            工号
          </label>
          <input
            id={`workNumber-${entry.id}`}
            type="text"
            value={entry.workNumber}
            disabled={disabled}
            placeholder="如：A001"
            onChange={(e) => onChange(entry.id, "workNumber", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor={`workType-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            工种
          </label>
          <input
            id={`workType-${entry.id}`}
            type="text"
            value={entry.workType}
            disabled={disabled}
            placeholder="如：钢筋工"
            onChange={(e) => onChange(entry.id, "workType", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor={`workHours-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            工时
          </label>
          <input
            id={`workHours-${entry.id}`}
            type="text"
            value={entry.workHours}
            disabled={disabled}
            placeholder="如：8"
            onChange={(e) => onChange(entry.id, "workHours", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
      </div>
    </div>
  );
}
