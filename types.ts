
export interface NutritionItem {
  item: string;
  benefit: string;
}

export interface AnalysisResult {
  fractureDetected: boolean;
  confidence: number;
  diagnosis: string;
  details: string;
  precautions: string[];
  nutrition: NutritionItem[];
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}
