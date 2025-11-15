export interface PatientFlow {
  startLocation: string;
  endHospital: string;
  nrPatients: number;
  historicalData?: YearlyPatientFlow[];
}

export interface YearlyPatientFlow {
  year: number;
  patients: number;
}

export interface Location {
  name: string;
  lat: number;
  lng: number;
  type: 'city' | 'hospital';
}

export interface FlowData {
  source: Location;
  target: Location;
  value: number;
  historicalData?: YearlyPatientFlow[];
}

export interface SankeyNode {
  name: string;
  location: Location;
}

export interface SankeyLink {
  source: number;
  target: number;
  value: number;
}
