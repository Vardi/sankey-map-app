import React, { useState } from 'react';
import type { PatientFlow } from '../types';
import { csvTemplate } from '../data/sampleData';

interface DataLoaderProps {
  onDataLoad: (data: PatientFlow[]) => void;
  onLoadSampleData: () => void;
}

export const DataLoader: React.FC<DataLoaderProps> = ({ onDataLoad, onLoadSampleData }) => {
  const [error, setError] = useState<string>('');

  const parseCSV = (text: string): PatientFlow[] => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) {
      throw new Error('CSV file must contain a header and at least one data row');
    }

    const header = lines[0].split(',').map(h => h.trim());
    const expectedHeaders = ['StartLocation', 'EndHospital', 'NrPatients'];
    
    const hasValidHeaders = expectedHeaders.every(h => 
      header.some(col => col.toLowerCase() === h.toLowerCase())
    );

    if (!hasValidHeaders) {
      throw new Error('CSV must have columns: StartLocation, EndHospital, NrPatients');
    }

    const data: PatientFlow[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values = line.split(',').map(v => v.trim());
      if (values.length !== 3) {
        throw new Error(`Invalid row ${i + 1}: expected 3 columns`);
      }

      const nrPatients = parseInt(values[2], 10);
      if (isNaN(nrPatients)) {
        throw new Error(`Invalid patient count on row ${i + 1}: ${values[2]}`);
      }

      data.push({
        startLocation: values[0],
        endHospital: values[1],
        nrPatients,
      });
    }

    return data;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError('');
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        
        if (file.name.endsWith('.json')) {
          const jsonData = JSON.parse(text);
          if (!Array.isArray(jsonData)) {
            throw new Error('JSON must be an array of patient flow objects');
          }
          onDataLoad(jsonData);
        } else if (file.name.endsWith('.csv')) {
          const csvData = parseCSV(text);
          onDataLoad(csvData);
        } else {
          throw new Error('Unsupported file format. Please use .csv or .json');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to parse file');
      }
    };

    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    const blob = new Blob([csvTemplate], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patient-flow-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="data-loader">
      <div className="button-group">
        <button onClick={onLoadSampleData} className="btn btn-primary">
          Load Sample Data
        </button>
        
        <label className="btn btn-secondary">
          Upload Data File
          <input
            type="file"
            accept=".csv,.json"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>

        <button onClick={downloadTemplate} className="btn btn-outline">
          Download CSV Template
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  );
};
