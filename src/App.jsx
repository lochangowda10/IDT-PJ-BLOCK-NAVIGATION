import React, { useState } from 'react';
import NavigationControls from './frontend/NavigationControls';
import FloorMapViewer from './maps/FloorMapViewer';
import { floors, locations, getRoute } from './backend/RouteDatabase';

function App() {
  const [selectedFloorId, setSelectedFloorId] = useState(floors[0].id);
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [routeSteps, setRouteSteps] = useState([]);
  
  const selectedFloor = floors.find(f => f.id === selectedFloorId);
  const selectedDestination = locations.find(l => l.id === selectedDestinationId);

  const handleNavigate = () => {
    if (selectedDestinationId) {
      // For Phase 1, we assume the starting point is always the Main Entry
      const steps = getRoute('main-entry', selectedDestinationId);
      setRouteSteps(steps);
      
      // Auto-switch to the destination's floor
      if (selectedDestination && selectedDestination.floorId !== selectedFloorId) {
        setSelectedFloorId(selectedDestination.floorId);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center bg-indigo-600 text-white p-2 rounded-lg">
                <span className="font-bold text-xl tracking-tight">PJ</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900 leading-tight">Block Navigation</h1>
                <p className="text-xs text-gray-500">Campus Indoor Wayfinding</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 h-full">
          {/* Left Column - Controls (1/3 width on lg) */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <NavigationControls 
              selectedFloor={selectedFloor}
              setSelectedFloorId={(id) => {
                setSelectedFloorId(id);
                // Clear route when manually changing floors to avoid confusion
                setRouteSteps([]);
              }}
              selectedDestinationId={selectedDestinationId}
              setSelectedDestinationId={(id) => {
                setSelectedDestinationId(id);
                setRouteSteps([]);
              }}
              onNavigate={handleNavigate}
            />
            
            {/* Context/Help Card */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-sm font-semibold text-blue-800 mb-2">Need Help?</h3>
              <p className="text-xs text-blue-600 mb-3 leading-relaxed">
                You are currently at the <strong>Main Entry</strong>. Select your destination from the dropdown above and tap "Show Route" to get step-by-step directions.
              </p>
            </div>
          </div>
          
          {/* Right Column - Map Viewer (2/3 width on lg) */}
          <div className="lg:w-2/3 min-h-[500px]">
            <FloorMapViewer 
              selectedFloor={selectedFloor} 
              routeSteps={routeSteps}
              destination={selectedDestination}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
