export enum AppView {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY',
  SCANNER = 'SCANNER',
  MAP = 'MAP',
  EDUCATION = 'EDUCATION',
  PROFILE = 'PROFILE'
}

export enum WasteType {
  ORGANIC = 'ORGANIC',
  ANORGANIC = 'ANORGANIC',
  B3 = 'B3', // Hazardous
  RESIDUE = 'RESIDUE',
  UNKNOWN = 'UNKNOWN'
}

export interface WasteAnalysisResult {
  identifiedObject: string;
  category: WasteType;
  confidence: number;
  handlingTips: string[];
  recyclingPotential: 'HIGH' | 'MEDIUM' | 'LOW';
  pointsAwarded: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface UserStats {
  totalPoints: number;
  itemsScanned: number;
  streakDays: number;
  level: string;
}
