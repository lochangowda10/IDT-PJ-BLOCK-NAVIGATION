import React from 'react';
import { Search, MapPin, Layers, Navigation, ArrowRight } from 'lucide-react';
import { floors, locations } from '../backend/RouteDatabase';

const NavigationControls = ({ 
  selectedFloor, 
  setSelectedFloorId, 
  selectedDestinationId, 
  setSelectedDestinationId,
  onNavigate
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
        <h2 className="text-2xl font-bold mb-2 relative z-10">Where to?</h2>
        <p className="text-indigo-100 text-sm relative z-10">Find your way around the PJ Block.</p>
      </div>

      <div className="p-6 flex-grow flex flex-col space-y-8">
        {/* Floor Selection */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Layers size={18} className="text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-700">Select Floor</h3>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-xl">
            {floors.map(floor => (
              <button
                key={floor.id}
                onClick={() => setSelectedFloorId(floor.id)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  selectedFloor.id === floor.id 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
                }`}
              >
                {floor.name}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Search */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <MapPin size={18} className="text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-700">Find Room or Facility</h3>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <select
              value={selectedDestinationId || ''}
              onChange={(e) => setSelectedDestinationId(e.target.value)}
              className="block w-full pl-10 pr-10 py-3 text-base border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-xl bg-gray-50 border appearance-none transition-shadow text-gray-700"
            >
              <option value="" disabled>Select your destination...</option>
              {locations.map(loc => (
                <option key={loc.id} value={loc.id}>
                  {loc.name} ({floors.find(f => f.id === loc.floorId)?.name})
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
              <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto pt-6">
          <button
            onClick={onNavigate}
            disabled={!selectedDestinationId}
            className={`w-full flex items-center justify-center py-3 px-4 rounded-xl text-sm font-medium text-white transition-all duration-200 ${
              selectedDestinationId 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5' 
                : 'bg-indigo-300 cursor-not-allowed'
            }`}
          >
            <Navigation size={18} className="mr-2" />
            Show Route
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationControls;
