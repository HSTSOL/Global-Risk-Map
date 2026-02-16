
import { RiskLevel, MilitaryBase, BaseType } from './types';

export const RISK_COLORS = {
  [RiskLevel.LOW]: '#064e3b',      // Dark Phosphor Green (Stable)
  [RiskLevel.MEDIUM]: '#d97706',   // Amber
  [RiskLevel.HIGH]: '#ea580c',     // Orange
  [RiskLevel.CRITICAL]: '#dc2626', // Red
  [RiskLevel.UNKNOWN]: '#022c22'    // Deep Forest
};

export const RISK_GRADIENTS = {
  [RiskLevel.LOW]: 'from-emerald-950/20 to-emerald-950/5',
  [RiskLevel.MEDIUM]: 'from-amber-500/10 to-transparent',
  [RiskLevel.HIGH]: 'from-orange-500/10 to-transparent',
  [RiskLevel.CRITICAL]: 'from-red-500/10 to-transparent',
  [RiskLevel.UNKNOWN]: 'from-emerald-950/5 to-transparent'
};

export const MOCK_BASES: MilitaryBase[] = [
  // Europe & NATO
  { id: 'ramstein', name: 'Ramstein Air Base', type: BaseType.NATO, coordinates: [7.5963, 49.4367], countryCode: 'de', isMajor: true },
  { id: 'spangdahlem', name: 'Spangdahlem AB', type: BaseType.NATO, coordinates: [6.6922, 49.9725], countryCode: 'de' },
  { id: 'incirlik', name: 'Incirlik Air Base', type: BaseType.NATO, coordinates: [35.4258, 37.0019], countryCode: 'tr', isMajor: true },
  { id: 'rota', name: 'Naval Station Rota', type: BaseType.NATO, coordinates: [-6.3492, 36.6475], countryCode: 'es', isMajor: true },
  { id: 'moron', name: 'Morón Air Base', type: BaseType.NATO, coordinates: [-5.6156, 37.1750], countryCode: 'es' },
  { id: 'lakenheath', name: 'RAF Lakenheath', type: BaseType.NATO, coordinates: [0.5542, 52.4081], countryCode: 'gb' },
  { id: 'mildenhall', name: 'RAF Mildenhall', type: BaseType.NATO, coordinates: [0.4889, 52.3639], countryCode: 'gb' },
  { id: 'aviano', name: 'Aviano Air Base', type: BaseType.NATO, coordinates: [12.5964, 46.0319], countryCode: 'it' },
  { id: 'sigonella', name: 'NAS Sigonella', type: BaseType.NATO, coordinates: [14.9219, 37.4017], countryCode: 'it', isMajor: true },
  { id: 'souda-bay', name: 'NSA Souda Bay', type: BaseType.NATO, coordinates: [24.1500, 35.4833], countryCode: 'gr' },
  { id: 'mihail-kogalniceanu', name: 'MK Air Base', type: BaseType.STRATEGIC, coordinates: [28.4875, 44.3622], countryCode: 'ro' },
  
  // Middle East & Africa
  { id: 'djibouti', name: 'Camp Lemonnier', type: BaseType.STRATEGIC, coordinates: [43.1494, 11.5475], countryCode: 'dj', isMajor: true },
  { id: 'agadez', name: 'Base 201 Agadez', type: BaseType.STRATEGIC, coordinates: [7.9897, 16.9667], countryCode: 'ne' },
  { id: 'bahrain', name: 'NSA Bahrain', type: BaseType.NAVAL, coordinates: [50.6074, 26.2131], countryCode: 'bh', isMajor: true },
  { id: 'al-udeid', name: 'Al Udeid Air Base', type: BaseType.AIRBASE, coordinates: [51.3148, 25.1171], countryCode: 'qa', isMajor: true },
  { id: 'al-dhafra', name: 'Al Dhafra AB', type: BaseType.AIRBASE, coordinates: [54.5472, 24.2483], countryCode: 'ae' },
  { id: 'camp-arifjan', name: 'Camp Arifjan', type: BaseType.STRATEGIC, coordinates: [48.1611, 28.8794], countryCode: 'kw' },
  { id: 'prince-sultan', name: 'Prince Sultan AB', type: BaseType.AIRBASE, coordinates: [47.5817, 24.0625], countryCode: 'sa' },
  { id: 'kenya', name: 'Camp Simba', type: BaseType.STRATEGIC, coordinates: [40.9167, -2.2833], countryCode: 'ke' },
  
  // Indo-Pacific
  { id: 'yokosuka', name: 'Fleet Activities Yokosuka', type: BaseType.NAVAL, coordinates: [139.6719, 35.2931], countryCode: 'jp', isMajor: true },
  { id: 'sasebo', name: 'CFAS Sasebo', type: BaseType.NAVAL, coordinates: [129.7150, 33.1611], countryCode: 'jp' },
  { id: 'misawa', name: 'Misawa Air Base', type: BaseType.AIRBASE, coordinates: [141.3686, 40.7042], countryCode: 'jp' },
  { id: 'kadena', name: 'Kadena Air Base', type: BaseType.AIRBASE, coordinates: [127.7675, 26.3556], countryCode: 'jp', isMajor: true },
  { id: 'guam', name: 'Andersen Air Force Base', type: BaseType.STRATEGIC, coordinates: [144.9245, 13.5783], countryCode: 'gu', isMajor: true },
  { id: 'apra-harbor', name: 'Guam Naval Base', type: BaseType.NAVAL, coordinates: [144.6400, 13.4400], countryCode: 'gu' },
  { id: 'camp-humphreys', name: 'Camp Humphreys', type: BaseType.STRATEGIC, coordinates: [127.0256, 36.9650], countryCode: 'kr', isMajor: true },
  { id: 'kunsan', name: 'Kunsan Air Base', type: BaseType.AIRBASE, coordinates: [126.6156, 35.9261], countryCode: 'kr' },
  { id: 'jeju', name: 'Jeju Naval Base', type: BaseType.NAVAL, coordinates: [126.4800, 33.2400], countryCode: 'kr' },
  { id: 'singapore', name: 'Changi Naval Base', type: BaseType.NAVAL, coordinates: [104.0247, 1.3217], countryCode: 'sg' },
  { id: 'darwin', name: 'RAAF Base Darwin', type: BaseType.AIRBASE, coordinates: [130.8767, -12.4147], countryCode: 'au' },
  { id: 'hmas-stirling', name: 'HMAS Stirling', type: BaseType.NAVAL, coordinates: [115.7417, -32.2039], countryCode: 'au' },
  { id: 'subic', name: 'Subic Bay Hub', type: BaseType.STRATEGIC, coordinates: [120.3111, 14.8219], countryCode: 'ph' },
  { id: 'clark', name: 'Clark Air Base', type: BaseType.AIRBASE, coordinates: [120.5603, 15.1858], countryCode: 'ph' },

  // Americas
  { id: 'norfolk', name: 'Naval Station Norfolk', type: BaseType.NAVAL, coordinates: [-76.2972, 36.9375], countryCode: 'us', isMajor: true },
  { id: 'san-diego', name: 'Naval Base San Diego', type: BaseType.NAVAL, coordinates: [-117.1222, 32.6847], countryCode: 'us', isMajor: true },
  { id: 'guantanamo', name: 'Guantanamo Bay', type: BaseType.NAVAL, coordinates: [-75.1500, 19.9167], countryCode: 'cu' },
  { id: 'soto-cano', name: 'Soto Cano Air Base', type: BaseType.STRATEGIC, coordinates: [-87.6417, 14.3850], countryCode: 'hn' },
  { id: 'manta', name: 'Manta Eloy Alfaro', type: BaseType.STRATEGIC, coordinates: [-80.6781, -0.9472], countryCode: 'ec' },
  { id: 'hato', name: 'Curacao Hato Base', type: BaseType.STRATEGIC, coordinates: [-68.9594, 12.1889], countryCode: 'cw' },
  { id: 'sao-paulo', name: 'Santos Naval Base', type: BaseType.NAVAL, coordinates: [-46.3333, -23.9333], countryCode: 'br' },
  { id: 'falklands', name: 'Mount Pleasant', type: BaseType.STRATEGIC, coordinates: [-58.4472, -51.8231], countryCode: 'fk', isMajor: true },

  // Others & Islands
  { id: 'diego-garcia', name: 'Diego Garcia Base', type: BaseType.STRATEGIC, coordinates: [72.4111, -7.3133], countryCode: 'io', isMajor: true },
  { id: 'thule', name: 'Pituffik Space Base', type: BaseType.STRATEGIC, coordinates: [-68.7558, 76.5311], countryCode: 'gl' },
  { id: 'ascension', name: 'Ascension Island Base', type: BaseType.AIRBASE, coordinates: [-14.4147, -7.9333], countryCode: 'sh' }
];

export const MOCK_RISK_DATA: Record<string, { score: number; level: RiskLevel }> = {
  "USA": { score: 12, level: RiskLevel.LOW },
  "CAN": { score: 8, level: RiskLevel.LOW },
  "RUS": { score: 88, level: RiskLevel.CRITICAL },
  "CHN": { score: 68, level: RiskLevel.HIGH },
  "UKR": { score: 98, level: RiskLevel.CRITICAL },
  "AFG": { score: 92, level: RiskLevel.CRITICAL },
  "IRN": { score: 82, level: RiskLevel.HIGH },
  "SAU": { score: 52, level: RiskLevel.MEDIUM },
  "BRA": { score: 42, level: RiskLevel.MEDIUM },
  "IND": { score: 48, level: RiskLevel.MEDIUM },
  "DEU": { score: 18, level: RiskLevel.LOW },
  "FRA": { score: 22, level: RiskLevel.LOW },
  "GBR": { score: 20, level: RiskLevel.LOW },
  "AUS": { score: 10, level: RiskLevel.LOW },
  "JPN": { score: 12, level: RiskLevel.LOW },
  "ISR": { score: 78, level: RiskLevel.HIGH },
  "MEX": { score: 58, level: RiskLevel.HIGH },
  "NGA": { score: 72, level: RiskLevel.HIGH },
  "EGY": { score: 64, level: RiskLevel.HIGH },
  "PRK": { score: 94, level: RiskLevel.CRITICAL },
  "VEN": { score: 84, level: RiskLevel.HIGH }
};
