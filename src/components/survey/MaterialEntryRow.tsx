import type { MaterialEntry } from "@/types/survey";

interface MaterialEntryRowProps {
  entry: MaterialEntry;
  index: number;
  disabled: boolean;
  canRemove: boolean;
  onChange: (
    id: string,
    field: keyof Omit<MaterialEntry, "id">,
    value: string,
  ) => void;
  onRemove: (id: string) => void;
}

export function MaterialEntryRow({
  entry,
  index,
  disabled,
  canRemove,
  onChange,
  onRemove,
}: MaterialEntryRowProps) {
  const inputClass = disabled
    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
    : "border-slate-300 bg-white text-slate-800 hover:border-sky-300 focus:border-sky-400";

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-medium text-sky-600">
          材料记录 {index + 1}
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
            htmlFor={`materialName-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            材料
          </label>
          <input
            id={`materialName-${entry.id}`}
            type="text"
            value={entry.materialName}
            disabled={disabled}
            placeholder="如：水泥"
            onChange={(e) => onChange(entry.id, "materialName", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor={`unit-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            单位
          </label>
          <input
            id={`unit-${entry.id}`}
            type="text"
            value={entry.unit}
            disabled={disabled}
            placeholder="如：吨"
            onChange={(e) => onChange(entry.id, "unit", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor={`quantity-${entry.id}`}
            className="block text-xs font-medium text-slate-600"
          >
            数量
          </label>
          <input
            id={`quantity-${entry.id}`}
            type="text"
            value={entry.quantity}
            disabled={disabled}
            placeholder="如：10"
            onChange={(e) => onChange(entry.id, "quantity", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200 ${inputClass}`}
          />
        </div>
      </div>
    </div>
  );
}
