export enum WiperPosition {
  DRIVER = "Driver Side",
  PASSENGER = "Passenger Side",
  REAR = "Rear Window"
}

export interface WiperPart {
  id: string;
  position: WiperPosition;
  size: string;
  type: string; // e.g., "Hybrid Beam", "Standard"
  partNumber: string;
  price: number;
}

export interface YearConfig {
  yearRange: string;
  parts: WiperPart[];
}

export interface CarModel {
  id: string;
  name: string;
  years: YearConfig[];
}

export interface CarData {
  [modelId: string]: CarModel;
}