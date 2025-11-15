import type { PatientFlow } from '../types';

// Sample patient flow data for Northern Norway
export const samplePatientFlows: PatientFlow[] = [
  // Flows to UNN (Tromsø)
  { startLocation: 'Alta', endHospital: 'UNN', nrPatients: 1003 },
  { startLocation: 'Harstad', endHospital: 'UNN', nrPatients: 302 },
  { startLocation: 'Tromsø', endHospital: 'UNN', nrPatients: 4521 },
  { startLocation: 'Narvik', endHospital: 'UNN', nrPatients: 156 },
  { startLocation: 'Hammerfest', endHospital: 'UNN', nrPatients: 678 },
  { startLocation: 'Kirkenes', endHospital: 'UNN', nrPatients: 234 },
  { startLocation: 'Finnsnes', endHospital: 'UNN', nrPatients: 892 },
  { startLocation: 'Sortland', endHospital: 'UNN', nrPatients: 421 },
  
  // Flows to Bodø Sykehus
  { startLocation: 'Bodø', endHospital: 'Bodø Sykehus', nrPatients: 3245 },
  { startLocation: 'Harstad', endHospital: 'Bodø Sykehus', nrPatients: 32 },
  { startLocation: 'Narvik', endHospital: 'Bodø Sykehus', nrPatients: 89 },
  { startLocation: 'Mo i Rana', endHospital: 'Bodø Sykehus', nrPatients: 567 },
  { startLocation: 'Sortland', endHospital: 'Bodø Sykehus', nrPatients: 145 },
  
  // Flows to Hammerfest Sykehus
  { startLocation: 'Hammerfest', endHospital: 'Hammerfest Sykehus', nrPatients: 1876 },
  { startLocation: 'Alta', endHospital: 'Hammerfest Sykehus', nrPatients: 234 },
  
  // Flows to Kirkenes Sykehus
  { startLocation: 'Kirkenes', endHospital: 'Kirkenes Sykehus', nrPatients: 1543 },
  
  // Flows to Narvik Sykehus
  { startLocation: 'Narvik', endHospital: 'Narvik Sykehus', nrPatients: 2187 },
  { startLocation: 'Harstad', endHospital: 'Narvik Sykehus', nrPatients: 124 },
];

// CSV template for users to download
export const csvTemplate = `StartLocation,EndHospital,NrPatients
Alta,UNN,1003
Harstad,UNN,302
Harstad,Bodø Sykehus,32
Tromsø,UNN,4521
Bodø,Bodø Sykehus,3245`;
