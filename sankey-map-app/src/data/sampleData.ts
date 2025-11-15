import type { PatientFlow, YearlyPatientFlow } from '../types';

// Helper function to generate realistic historical data
const generateHistoricalData = (
  currentYearPatients: number,
  startYear: number = 2015,
  endYear: number = 2025
): YearlyPatientFlow[] => {
  const years: YearlyPatientFlow[] = [];
  const numYears = endYear - startYear + 1;
  
  // Create a baseline with some variation
  // Start with 70-90% of current value 10 years ago
  const startMultiplier = 0.7 + Math.random() * 0.2;
  const baselineStart = Math.round(currentYearPatients * startMultiplier);
  
  // Calculate growth rate to reach current year value
  const totalGrowth = currentYearPatients - baselineStart;
  const averageGrowthPerYear = totalGrowth / (numYears - 1);
  
  for (let i = 0; i < numYears; i++) {
    const year = startYear + i;
    
    // Linear growth with some random variation
    const baseValue = baselineStart + (averageGrowthPerYear * i);
    
    // Add random variation (±15%)
    const variation = (Math.random() - 0.5) * 0.3;
    const patients = Math.round(baseValue * (1 + variation));
    
    years.push({
      year,
      patients: Math.max(1, patients) // Ensure at least 1 patient
    });
  }
  
  // Ensure the last year matches current year (2025)
  years[years.length - 1].patients = currentYearPatients;
  
  return years;
};

// Sample patient flow data for Northern Norway with historical data
export const samplePatientFlows: PatientFlow[] = [
  // Flows to UNN (Tromsø)
  { 
    startLocation: 'Alta', 
    endHospital: 'UNN', 
    nrPatients: 10003,
    historicalData: generateHistoricalData(10003)
  },
  { 
    startLocation: 'Harstad', 
    endHospital: 'UNN', 
    nrPatients: 302,
    historicalData: generateHistoricalData(302)
  },
  { 
    startLocation: 'Tromsø', 
    endHospital: 'UNN', 
    nrPatients: 4521,
    historicalData: generateHistoricalData(4521)
  },
  { 
    startLocation: 'Narvik', 
    endHospital: 'UNN', 
    nrPatients: 156,
    historicalData: generateHistoricalData(156)
  },
  { 
    startLocation: 'Hammerfest', 
    endHospital: 'UNN', 
    nrPatients: 678,
    historicalData: generateHistoricalData(678)
  },
  { 
    startLocation: 'Kirkenes', 
    endHospital: 'UNN', 
    nrPatients: 234,
    historicalData: generateHistoricalData(234)
  },
  { 
    startLocation: 'Finnsnes', 
    endHospital: 'UNN', 
    nrPatients: 892,
    historicalData: generateHistoricalData(892)
  },
  { 
    startLocation: 'Sortland', 
    endHospital: 'UNN', 
    nrPatients: 421,
    historicalData: generateHistoricalData(421)
  },
  
  // Flows to Bodø Sykehus
  { 
    startLocation: 'Bodø', 
    endHospital: 'Bodø Sykehus', 
    nrPatients: 3245,
    historicalData: generateHistoricalData(3245)
  },
  { 
    startLocation: 'Harstad', 
    endHospital: 'Bodø Sykehus', 
    nrPatients: 32,
    historicalData: generateHistoricalData(32)
  },
  { 
    startLocation: 'Narvik', 
    endHospital: 'Bodø Sykehus', 
    nrPatients: 89,
    historicalData: generateHistoricalData(89)
  },
  { 
    startLocation: 'Mo i Rana', 
    endHospital: 'Bodø Sykehus', 
    nrPatients: 567,
    historicalData: generateHistoricalData(567)
  },
  { 
    startLocation: 'Sortland', 
    endHospital: 'Bodø Sykehus', 
    nrPatients: 145,
    historicalData: generateHistoricalData(145)
  },
  
  // Flows to Hammerfest Sykehus
  { 
    startLocation: 'Hammerfest', 
    endHospital: 'Hammerfest Sykehus', 
    nrPatients: 1876,
    historicalData: generateHistoricalData(1876)
  },
  { 
    startLocation: 'Alta', 
    endHospital: 'Hammerfest Sykehus', 
    nrPatients: 234,
    historicalData: generateHistoricalData(234)
  },
  
  // Flows to Kirkenes Sykehus
  { 
    startLocation: 'Kirkenes', 
    endHospital: 'Kirkenes Sykehus', 
    nrPatients: 1543,
    historicalData: generateHistoricalData(1543)
  },
  
  // Flows to Narvik Sykehus
  { 
    startLocation: 'Narvik', 
    endHospital: 'Narvik Sykehus', 
    nrPatients: 2187,
    historicalData: generateHistoricalData(2187)
  },
  { 
    startLocation: 'Harstad', 
    endHospital: 'Narvik Sykehus', 
    nrPatients: 124,
    historicalData: generateHistoricalData(124)
  },
];

// CSV template for users to download
export const csvTemplate = `StartLocation,EndHospital,NrPatients
Alta,UNN,1003
Harstad,UNN,302
Harstad,Bodø Sykehus,32
Tromsø,UNN,4521
Bodø,Bodø Sykehus,3245`;
