
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
  UNKNOWN = 'UNKNOWN'
}

export enum BaseType {
  NATO = 'NATO',
  STRATEGIC = 'STRATEGIC',
  NAVAL = 'NAVAL',
  AIRBASE = 'AIRBASE'
}

export interface MilitaryBase {
  id: string;
  name: string;
  type: BaseType;
  coordinates: [number, number]; // [longitude, latitude]
  countryCode: string; // Alpha-2 code for flag display
  isMajor?: boolean; // Used to filter "most important" bases for free users
}

export interface IntelligenceResponse {
  summary: string;
  politicalStability: string;
  conflictPotential: string;
  economicRisk: string;
  ngoWatch: string;
  keyThreats: string[];
}

export interface LayerVisibility {
  risk: boolean;
  bases: boolean;
  hud: boolean;
}
