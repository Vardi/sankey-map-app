import React from 'react';
import type { FlowData } from '../types';
import { TimeSeriesChart } from './TimeSeriesChart';

interface InfoPanelProps {
  flows: FlowData[];
  hoveredFlow: FlowData | null;
  selectedFlow: FlowData | null;
  filterLocation: string;
  onFilterChange: (location: string) => void;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({
  flows,
  hoveredFlow,
  selectedFlow,
  filterLocation,
  onFilterChange,
}) => {
  // Get unique locations for filter
  const allLocations = new Set<string>();
  flows.forEach(flow => {
    allLocations.add(flow.source.name);
    allLocations.add(flow.target.name);
  });

  const sortedLocations = Array.from(allLocations).sort();

  // Calculate total patients
  const totalPatients = flows.reduce((sum, flow) => sum + flow.value, 0);

  // Get display flow (hovered or selected)
  const displayFlow = hoveredFlow || selectedFlow;

  return (
    <div className="info-panel">
      <h2>Patient Flow Analytics</h2>
      
      <div className="stats-section">
        <div className="stat">
          <span className="stat-label">Total Flows:</span>
          <span className="stat-value">{flows.length}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Total Patients:</span>
          <span className="stat-value">{totalPatients.toLocaleString()}</span>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="location-filter">Filter by Location:</label>
        <select
          id="location-filter"
          value={filterLocation}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">All Locations</option>
          {sortedLocations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      {displayFlow && (
        <div className="flow-details">
          <h3>{hoveredFlow ? 'Hovered Flow' : 'Selected Flow'}</h3>
          <div className="flow-info">
            <div className="flow-route">
              <span className="location-badge city">{displayFlow.source.name}</span>
              <span className="arrow">→</span>
              <span className="location-badge hospital">{displayFlow.target.name}</span>
            </div>
            <div className="patient-count">
              <strong>{displayFlow.value.toLocaleString()}</strong> patients (2025)
            </div>
            <div className="percentage">
              {((displayFlow.value / totalPatients) * 100).toFixed(1)}% of total
            </div>
          </div>

          {/* Show historical data chart only for selected flows (not hovered) */}
          {selectedFlow && !hoveredFlow && displayFlow.historicalData && displayFlow.historicalData.length > 0 && (
            <TimeSeriesChart
              data={displayFlow.historicalData}
              sourceName={displayFlow.source.name}
              targetName={displayFlow.target.name}
            />
          )}
        </div>
      )}

      <div className="legend">
        <h3>Legend</h3>
        <div className="legend-item">
          <span className="legend-icon">📍</span>
          <span>Origin City</span>
        </div>
        <div className="legend-item">
          <span className="legend-icon">🏥</span>
          <span>Hospital</span>
        </div>
        <div className="legend-item">
          <div className="flow-line"></div>
          <span>Patient Flow (width = volume)</span>
        </div>
      </div>

      <div className="instructions">
        <h3>How to Use</h3>
        <ul>
          <li>Hover over flow lines to see details</li>
          <li>Click on flow lines to select them</li>
          <li>Click on markers to see location stats</li>
          <li>Use filter to focus on specific locations</li>
        </ul>
      </div>
    </div>
  );
};
