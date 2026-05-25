import React from 'react';
import { Map, MapPin, Search } from 'lucide-react';

const FloorMapViewer = ({ selectedFloor, routeSteps, destination }) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Map Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-white px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {selectedFloor.name} Map
          </h2>
          <p className="text-sm text-gray-500 mt-1">PJ Block Layout</p>
        </div>
        <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <Map size={20} />
        </div>
      </div>

      {/* Map Visualization Area */}
      <div className="flex-grow relative bg-slate-50 p-6 flex flex-col items-center justify-center min-h-[400px]">
        {/* Placeholder for actual grid/map data */}
        <div className="w-full h-full max-w-2xl border-2 border-dashed border-indigo-200 rounded-xl bg-indigo-50/50 flex flex-col items-center justify-center p-8 text-center transition-all">
          
          <MapPin size={48} className="text-indigo-400 mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-indigo-900 mb-2">
            Map Visualization Layer
          </h3>
          <p className="text-sm text-indigo-700 max-w-md mx-auto opacity-80">
            Grid and layout coordinates will be rendered here. The container is flexible and ready to receive absolute positioned elements for rooms, corridors, and paths.
          </p>
          
          {destination && (
             <div className="mt-8 px-6 py-3 bg-white rounded-lg shadow-sm border border-indigo-100 animate-pulse inline-flex items-center space-x-2">
               <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
               <span className="text-indigo-800 font-medium text-sm">Locating: {destination.name} on {selectedFloor.name}</span>
             </div>
          )}
        </div>
      </div>

      {/* Text-Based Directional Route Steps Layer */}
      {routeSteps && routeSteps.length > 0 && (
        <div className="bg-white border-t border-gray-100 p-6">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
            <Search size={16} className="mr-2 text-indigo-500" />
            Navigation Path
          </h3>
          <div className="space-y-4">
            {routeSteps.map((step, index) => (
              <div key={index} className="flex">
                <div className="flex flex-col items-center mr-4">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </div>
                  {index < routeSteps.length - 1 && (
                    <div className="w-px h-full bg-indigo-100 my-1"></div>
                  )}
                </div>
                <p className="text-gray-700 text-sm py-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FloorMapViewer;
