import { useState, useMemo } from 'react';
import { MapContainer } from 'react-leaflet';
import type { PatientFlow, FlowData, Location } from './types';
import { locations, getLocationByName } from './data/locations';
import { samplePatientFlows } from './data/sampleData';
import { DataLoader } from './components/DataLoader';
import { MapView } from './components/MapView';
import { SankeyOverlay } from './components/SankeyOverlay';
import { InfoPanel } from './components/InfoPanel';
import './App.css';

function App() {
  const [patientFlows, setPatientFlows] = useState<PatientFlow[]>([]);
  const [selectedFlow, setSelectedFlow] = useState<FlowData | null>(null);
  const [hoveredFlow, setHoveredFlow] = useState<FlowData | null>(null);
  const [filterLocation, setFilterLocation] = useState<string>('');

  // Transform patient flows to flow data with coordinates
  const flowData = useMemo((): FlowData[] => {
    return patientFlows
      .map(flow => {
        const source = getLocationByName(flow.startLocation);
        const target = getLocationByName(flow.endHospital);
        
        if (!source || !target) {
          console.warn(`Missing location data for: ${flow.startLocation} -> ${flow.endHospital}`);
          return null;
        }

        return {
          source,
          target,
          value: flow.nrPatients,
        };
      })
      .filter((flow): flow is FlowData => flow !== null);
  }, [patientFlows]);

  // Apply filter
  const filteredFlows = useMemo(() => {
    if (!filterLocation) return flowData;
    
    return flowData.filter(
      flow => flow.source.name === filterLocation || flow.target.name === filterLocation
    );
  }, [flowData, filterLocation]);

  // Get active locations (those with flows)
  const activeLocations = useMemo(() => {
    const locationSet = new Set<string>();
    filteredFlows.forEach(flow => {
      locationSet.add(flow.source.name);
      locationSet.add(flow.target.name);
    });
    
    return locations.filter(loc => locationSet.has(loc.name));
  }, [filteredFlows]);

  const handleLoadSampleData = () => {
    setPatientFlows(samplePatientFlows);
    setFilterLocation('');
    setSelectedFlow(null);
  };

  const handleDataLoad = (data: PatientFlow[]) => {
    setPatientFlows(data);
    setFilterLocation('');
    setSelectedFlow(null);
  };

  const handleFlowClick = (flow: FlowData) => {
    setSelectedFlow(flow);
  };

  const handleLocationClick = (location: Location) => {
    setFilterLocation(location.name);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏥 Northern Norway Patient Flow Visualization</h1>
        <DataLoader onLoadSampleData={handleLoadSampleData} onDataLoad={handleDataLoad} />
      </header>

      <div className="app-content">
        <div className="map-wrapper">
          {filteredFlows.length > 0 ? (
            <MapContainer
              center={[68.5, 17.0]}
              zoom={6}
              style={{ height: '100%', width: '100%' }}
            >
              <MapView
                locations={activeLocations}
                flows={filteredFlows}
                selectedFlow={selectedFlow}
                onLocationClick={handleLocationClick}
              />
              <SankeyOverlay
                flows={filteredFlows}
                selectedFlow={selectedFlow}
                onFlowHover={setHoveredFlow}
                onFlowClick={handleFlowClick}
              />
            </MapContainer>
          ) : (
            <div className="empty-state">
              <h2>No Data Loaded</h2>
              <p>Load sample data or upload your own dataset to visualize patient flows</p>
            </div>
          )}
        </div>

        <InfoPanel
          flows={filteredFlows}
          hoveredFlow={hoveredFlow}
          selectedFlow={selectedFlow}
          filterLocation={filterLocation}
          onFilterChange={setFilterLocation}
        />
      </div>
    </div>
  );
}

export default App;
