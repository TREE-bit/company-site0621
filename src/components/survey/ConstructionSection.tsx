"use client";

import { constructionCategories } from "@/data/surveyData";
import type {
  ConstructionEntry,
  MachineryEntry,
  MaterialEntry,
  WorkerEntry,
} from "@/types/survey";
import { MachineryEntryRow } from "./MachineryEntryRow";
import { MaterialEntryRow } from "./MaterialEntryRow";
import { SelectField } from "./SelectField";
import { WorkerEntryRow } from "./WorkerEntryRow";

interface DetailBlockProps {
  title: string;
  disabled: boolean;
  emptyHint: string;
  onAdd: () => void;
  children: React.ReactNode;
}

function DetailBlock({
  title,
  disabled,
  emptyHint,
  onAdd,
  children,
}: DetailBlockProps) {
  return (
    <div className="space-y-3 rounded-lg border border-slate-200 bg-white/60 p-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-slate-700">
          {title}
        </label>
        {!disabled && (
          <button
            type="button"
            onClick={onAdd}
            className="rounded-md bg-sky-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-sky-600"
          >
            + 新增记录
          </button>
        )}
      </div>
      {disabled ? (
        <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center">
          <p className="text-sm text-slate-400">{emptyHint}</p>
        </div>
      ) : (
        <div className="space-y-3">{children}</div>
      )}
    </div>
  );
}

interface ConstructionCardProps {
  entry: ConstructionEntry;
  index: number;
  canRemove: boolean;
  onCategoryChange: (id: string, value: string) => void;
  onContentChange: (id: string, value: string) => void;
  onWorkerChange: (
    constructionId: string,
    workerId: string,
    field: keyof Omit<WorkerEntry, "id">,
    value: string,
  ) => void;
  onAddWorker: (constructionId: string) => void;
  onRemoveWorker: (constructionId: string, workerId: string) => void;
  onMaterialChange: (
    constructionId: string,
    materialId: string,
    field: keyof Omit<MaterialEntry, "id">,
    value: string,
  ) => void;
  onAddMaterial: (constructionId: string) => void;
  onRemoveMaterial: (constructionId: string, materialId: string) => void;
  onMachineryChange: (
    constructionId: string,
    machineryId: string,
    field: keyof Omit<MachineryEntry, "id">,
    value: string,
  ) => void;
  onAddMachinery: (constructionId: string) => void;
  onRemoveMachinery: (constructionId: string, machineryId: string) => void;
  onRemove: (id: string) => void;
}

export function ConstructionCard({
  entry,
  index,
  canRemove,
  onCategoryChange,
  onContentChange,
  onWorkerChange,
  onAddWorker,
  onRemoveWorker,
  onMaterialChange,
  onAddMaterial,
  onRemoveMaterial,
  onMachineryChange,
  onAddMachinery,
  onRemoveMachinery,
  onRemove,
}: ConstructionCardProps) {
  const categoryOptions = constructionCategories.map((item) => ({
    value: item.id,
    label: item.name,
  }));

  const selectedCategory = constructionCategories.find(
    (item) => item.id === entry.category,
  );
  const contentOptions = selectedCategory?.contents ?? [];
  const contentDisabled = !entry.category;
  const detailsDisabled = !entry.content;

  return (
    <article className="overflow-hidden rounded-xl border-2 border-sky-200 bg-gradient-to-br from-sky-50 to-white shadow-sm">
      <div className="flex items-center justify-between border-b border-sky-100 bg-sky-100/40 px-5 py-3">
        <span className="text-sm font-semibold text-sky-800">
          施工内容 {index + 1}
        </span>
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(entry.id)}
            className="text-xs text-slate-500 transition-colors hover:text-red-500"
          >
            删除此卡片
          </button>
        )}
      </div>

      <div className="space-y-6 p-5">
        <div className="relative">
          <div className="absolute top-8 left-4 hidden h-[calc(100%-2rem)] w-0.5 bg-sky-200 sm:block" />
          <div className="relative space-y-5 pl-0 sm:pl-8">
            <div className="relative">
              <span className="absolute top-3 hidden h-2.5 w-2.5 rounded-full bg-sky-400 sm:-left-[1.625rem] sm:block" />
              <SelectField
                id={`category-${entry.id}`}
                label="施工大类"
                value={entry.category}
                options={categoryOptions}
                placeholder="请选择施工大类"
                required
                onChange={(value) => onCategoryChange(entry.id, value)}
              />
            </div>

            <div className="relative">
              <span
                className={`absolute top-3 hidden h-2.5 w-2.5 rounded-full sm:-left-[1.625rem] sm:block ${
                  contentDisabled ? "bg-slate-300" : "bg-sky-400"
                }`}
              />
              <SelectField
                id={`content-${entry.id}`}
                label="施工内容"
                value={entry.content}
                options={contentOptions}
                placeholder={
                  contentDisabled ? "请先选择施工大类" : "请选择施工内容"
                }
                disabled={contentDisabled}
                required
                onChange={(value) => onContentChange(entry.id, value)}
              />
              {contentDisabled && (
                <p className="mt-1.5 text-xs text-slate-400">
                  需先选择施工大类后，方可选择对应的施工内容
                </p>
              )}
            </div>

            <div className="relative space-y-4">
              <span
                className={`absolute top-3 hidden h-2.5 w-2.5 rounded-full sm:-left-[1.625rem] sm:block ${
                  detailsDisabled ? "bg-slate-300" : "bg-sky-400"
                }`}
              />
              <DetailBlock
                title="工号、工种、工时"
                disabled={detailsDisabled}
                emptyHint="请先选择施工内容后，再填写工号、工种和工时"
                onAdd={() => onAddWorker(entry.id)}
              >
                {entry.workers.map((worker, workerIndex) => (
                  <WorkerEntryRow
                    key={worker.id}
                    entry={worker}
                    index={workerIndex}
                    disabled={detailsDisabled}
                    canRemove={entry.workers.length > 1}
                    onChange={(workerId, field, value) =>
                      onWorkerChange(entry.id, workerId, field, value)
                    }
                    onRemove={(workerId) =>
                      onRemoveWorker(entry.id, workerId)
                    }
                  />
                ))}
              </DetailBlock>

              <DetailBlock
                title="材料、单位、数量"
                disabled={detailsDisabled}
                emptyHint="请先选择施工内容后，再填写材料、单位和数量"
                onAdd={() => onAddMaterial(entry.id)}
              >
                {entry.materials.map((material, materialIndex) => (
                  <MaterialEntryRow
                    key={material.id}
                    entry={material}
                    index={materialIndex}
                    disabled={detailsDisabled}
                    canRemove={entry.materials.length > 1}
                    onChange={(materialId, field, value) =>
                      onMaterialChange(entry.id, materialId, field, value)
                    }
                    onRemove={(materialId) =>
                      onRemoveMaterial(entry.id, materialId)
                    }
                  />
                ))}
              </DetailBlock>

              <DetailBlock
                title="机械、数量、工时"
                disabled={detailsDisabled}
                emptyHint="请先选择施工内容后，再填写机械、数量和工时"
                onAdd={() => onAddMachinery(entry.id)}
              >
                {entry.machineries.map((machinery, machineryIndex) => (
                  <MachineryEntryRow
                    key={machinery.id}
                    entry={machinery}
                    index={machineryIndex}
                    disabled={detailsDisabled}
                    canRemove={entry.machineries.length > 1}
                    onChange={(machineryId, field, value) =>
                      onMachineryChange(entry.id, machineryId, field, value)
                    }
                    onRemove={(machineryId) =>
                      onRemoveMachinery(entry.id, machineryId)
                    }
                  />
                ))}
              </DetailBlock>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

interface ConstructionSectionProps {
  constructions: ConstructionEntry[];
  onCategoryChange: (id: string, value: string) => void;
  onContentChange: (id: string, value: string) => void;
  onWorkerChange: (
    constructionId: string,
    workerId: string,
    field: keyof Omit<WorkerEntry, "id">,
    value: string,
  ) => void;
  onAddWorker: (constructionId: string) => void;
  onRemoveWorker: (constructionId: string, workerId: string) => void;
  onMaterialChange: (
    constructionId: string,
    materialId: string,
    field: keyof Omit<MaterialEntry, "id">,
    value: string,
  ) => void;
  onAddMaterial: (constructionId: string) => void;
  onRemoveMaterial: (constructionId: string, materialId: string) => void;
  onMachineryChange: (
    constructionId: string,
    machineryId: string,
    field: keyof Omit<MachineryEntry, "id">,
    value: string,
  ) => void;
  onAddMachinery: (constructionId: string) => void;
  onRemoveMachinery: (constructionId: string, machineryId: string) => void;
  onAddConstruction: () => void;
  onRemoveConstruction: (id: string) => void;
}

export function ConstructionSection({
  constructions,
  onCategoryChange,
  onContentChange,
  onWorkerChange,
  onAddWorker,
  onRemoveWorker,
  onMaterialChange,
  onAddMaterial,
  onRemoveMaterial,
  onMachineryChange,
  onAddMachinery,
  onRemoveMachinery,
  onAddConstruction,
  onRemoveConstruction,
}: ConstructionSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-sm font-semibold text-white">
          2
        </span>
        <div>
          <h2 className="text-base font-semibold text-slate-800">施工内容</h2>
          <p className="text-xs text-slate-500">
            请按顺序填写：施工大类 → 施工内容 → 工号 / 工种 / 工时、材料 /
            单位 / 数量、机械 / 数量 / 工时
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {constructions.map((entry, index) => (
          <ConstructionCard
            key={entry.id}
            entry={entry}
            index={index}
            canRemove={constructions.length > 1}
            onCategoryChange={onCategoryChange}
            onContentChange={onContentChange}
            onWorkerChange={onWorkerChange}
            onAddWorker={onAddWorker}
            onRemoveWorker={onRemoveWorker}
            onMaterialChange={onMaterialChange}
            onAddMaterial={onAddMaterial}
            onRemoveMaterial={onRemoveMaterial}
            onMachineryChange={onMachineryChange}
            onAddMachinery={onAddMachinery}
            onRemoveMachinery={onRemoveMachinery}
            onRemove={onRemoveConstruction}
          />
        ))}

        <button
          type="button"
          onClick={onAddConstruction}
          className="flex w-full items-center justify-center rounded-xl border-2 border-dashed border-sky-300 bg-white py-3.5 text-sm font-medium text-sky-600 transition-colors hover:border-sky-400 hover:bg-sky-50"
        >
          + 新增卡片
        </button>
      </div>
    </section>
  );
}
