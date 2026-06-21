"use client";

import { useState } from "react";
import { reporterOptions, weatherOptions } from "@/data/surveyData";
import type {
  ConstructionEntry,
  MachineryEntry,
  MaterialEntry,
  SurveyFormData,
  WorkerEntry,
} from "@/types/survey";
import { ConstructionSection } from "./ConstructionSection";
import { SelectField } from "./SelectField";

function createWorkerEntry(): WorkerEntry {
  return {
    id: crypto.randomUUID(),
    workType: "",
    workNumber: "",
    workHours: "",
  };
}

function createMaterialEntry(): MaterialEntry {
  return {
    id: crypto.randomUUID(),
    materialName: "",
    unit: "",
    quantity: "",
  };
}

function createMachineryEntry(): MachineryEntry {
  return {
    id: crypto.randomUUID(),
    machineryName: "",
    quantity: "",
    workHours: "",
  };
}

function createConstructionEntry(): ConstructionEntry {
  return {
    id: crypto.randomUUID(),
    category: "",
    content: "",
    workers: [createWorkerEntry()],
    materials: [createMaterialEntry()],
    machineries: [createMachineryEntry()],
  };
}

const initialFormData: SurveyFormData = {
  reporter: "",
  weather: "",
  constructions: [createConstructionEntry()],
};

export function SurveyForm() {
  const [formData, setFormData] = useState<SurveyFormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const updateConstruction = (
    id: string,
    updater: (entry: ConstructionEntry) => ConstructionEntry,
  ) => {
    setFormData((prev) => ({
      ...prev,
      constructions: prev.constructions.map((entry) =>
        entry.id === id ? updater(entry) : entry,
      ),
    }));
  };

  const resetDetails = () => ({
    workers: [createWorkerEntry()],
    materials: [createMaterialEntry()],
    machineries: [createMachineryEntry()],
  });

  const handleCategoryChange = (id: string, value: string) => {
    updateConstruction(id, (entry) => ({
      ...entry,
      category: value,
      content: "",
      ...resetDetails(),
    }));
  };

  const handleContentChange = (id: string, value: string) => {
    updateConstruction(id, (entry) => ({
      ...entry,
      content: value,
      ...resetDetails(),
    }));
  };

  const handleWorkerChange = (
    constructionId: string,
    workerId: string,
    field: keyof Omit<WorkerEntry, "id">,
    value: string,
  ) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      workers: entry.workers.map((worker) =>
        worker.id === workerId ? { ...worker, [field]: value } : worker,
      ),
    }));
  };

  const handleAddWorker = (constructionId: string) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      workers: [...entry.workers, createWorkerEntry()],
    }));
  };

  const handleRemoveWorker = (constructionId: string, workerId: string) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      workers: entry.workers.filter((worker) => worker.id !== workerId),
    }));
  };

  const handleMaterialChange = (
    constructionId: string,
    materialId: string,
    field: keyof Omit<MaterialEntry, "id">,
    value: string,
  ) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      materials: entry.materials.map((material) =>
        material.id === materialId ? { ...material, [field]: value } : material,
      ),
    }));
  };

  const handleAddMaterial = (constructionId: string) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      materials: [...entry.materials, createMaterialEntry()],
    }));
  };

  const handleRemoveMaterial = (constructionId: string, materialId: string) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      materials: entry.materials.filter((material) => material.id !== materialId),
    }));
  };

  const handleMachineryChange = (
    constructionId: string,
    machineryId: string,
    field: keyof Omit<MachineryEntry, "id">,
    value: string,
  ) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      machineries: entry.machineries.map((machinery) =>
        machinery.id === machineryId
          ? { ...machinery, [field]: value }
          : machinery,
      ),
    }));
  };

  const handleAddMachinery = (constructionId: string) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      machineries: [...entry.machineries, createMachineryEntry()],
    }));
  };

  const handleRemoveMachinery = (
    constructionId: string,
    machineryId: string,
  ) => {
    updateConstruction(constructionId, (entry) => ({
      ...entry,
      machineries: entry.machineries.filter(
        (machinery) => machinery.id !== machineryId,
      ),
    }));
  };

  const handleAddConstruction = () => {
    setFormData((prev) => ({
      ...prev,
      constructions: [...prev.constructions, createConstructionEntry()],
    }));
  };

  const handleRemoveConstruction = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      constructions: prev.constructions.filter((entry) => entry.id !== id),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("提交施工日志：", formData);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      ...initialFormData,
      constructions: [createConstructionEntry()],
    });
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-sky-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
          <svg
            className="h-7 w-7 text-sky-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-slate-800">提交成功</h2>
        <p className="mt-2 text-sm text-slate-500">
          您的施工日志已成功提交，感谢您的填写。
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-600"
        >
          继续填写
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-sm font-semibold text-white">
            1
          </span>
          <h2 className="text-base font-semibold text-slate-800">基本信息</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id="reporter"
            label="填报人"
            value={formData.reporter}
            options={reporterOptions}
            placeholder="请选择填报人"
            required
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, reporter: value }))
            }
          />
          <SelectField
            id="weather"
            label="天气情况"
            value={formData.weather}
            options={weatherOptions}
            placeholder="请选择天气"
            required
            onChange={(value) =>
              setFormData((prev) => ({ ...prev, weather: value }))
            }
          />
        </div>
      </section>

      <ConstructionSection
        constructions={formData.constructions}
        onCategoryChange={handleCategoryChange}
        onContentChange={handleContentChange}
        onWorkerChange={handleWorkerChange}
        onAddWorker={handleAddWorker}
        onRemoveWorker={handleRemoveWorker}
        onMaterialChange={handleMaterialChange}
        onAddMaterial={handleAddMaterial}
        onRemoveMaterial={handleRemoveMaterial}
        onMachineryChange={handleMachineryChange}
        onAddMachinery={handleAddMachinery}
        onRemoveMachinery={handleRemoveMachinery}
        onAddConstruction={handleAddConstruction}
        onRemoveConstruction={handleRemoveConstruction}
      />

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
        >
          重置
        </button>
        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-8 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-sky-600"
        >
          提交
        </button>
      </div>
    </form>
  );
}
