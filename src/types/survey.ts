export interface WorkerEntry {
  id: string;
  workType: string;
  workNumber: string;
  workHours: string;
}

export interface MaterialEntry {
  id: string;
  materialName: string;
  unit: string;
  quantity: string;
}

export interface MachineryEntry {
  id: string;
  machineryName: string;
  quantity: string;
  workHours: string;
}

export interface ConstructionEntry {
  id: string;
  category: string;
  content: string;
  workers: WorkerEntry[];
  materials: MaterialEntry[];
  machineries: MachineryEntry[];
}

export interface SurveyFormData {
  reporter: string;
  weather: string;
  constructions: ConstructionEntry[];
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface ConstructionCategory {
  id: string;
  name: string;
  contents: SelectOption[];
}
