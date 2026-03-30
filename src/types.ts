export interface AnalysisInsight {
  type: 'complexity' | 'length' | 'style' | 'error';
  text: string;
}

export interface AnalysisResult {
  id: string;
  filename: string;
  language: string;
  complexity: number;
  readability: number;
  functions: number;
  timestamp: string;
  insights: AnalysisInsight[];
  code: string;
}

export type Page = 'login' | 'dashboard' | 'history';
