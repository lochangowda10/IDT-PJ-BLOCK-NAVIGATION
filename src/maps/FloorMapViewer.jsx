import React, { useEffect, useState } from 'react';
import { Map, MapPin, Search } from 'lucide-react';
import { entryPoints } from '../backend/RouteDatabase';

const FloorMapViewer = ({ selectedFloor, routeSteps, destination }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  // Trigger animation effect when destination changes
  useEffect(() => {
    if (destination) {
      setIsAnimating(false);
      setTimeout(() => setIsAnimating(true), 100); // slight delay to reset animation
    }
  }, [destination, selectedFloor]);

  const showPath = destination && destination.floorId === selectedFloor.id;
  const start = entryPoints[selectedFloor.id] || { x: 50, y: 50 };
  const end = showPath ? destination.coords : null;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Map Header */}
      <div className="bg-gradient-to-r from-indigo-50 to-white px-6 py-4 border-b border-gray-100 flex justify-between items-center z-10">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {selectedFloor.name}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {selectedFloor.id === 'f1' ? 'Library Level' : 'PJ Block Layout'}
          </p>
        </div>
        <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <Map size={20} />
        </div>
      </div>

      {/* Map Visualization Area */}
      <div className="flex-grow relative bg-slate-100 flex flex-col items-center justify-center overflow-hidden min-h-[400px]">
        {selectedFloor.image ? (
          <div className="relative w-full h-full max-h-[70vh] flex items-center justify-center p-4">
            <div className="relative inline-block w-full h-full shadow-md rounded-xl overflow-hidden bg-white">
              <img 
                src={selectedFloor.image} 
                alt={`${selectedFloor.name} map`} 
                className="w-full h-full object-contain"
              />
              
              {/* SVG Overlay for Realtime Tracking Path */}
              {showPath && start && end && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 20 }}>
                  <defs>
                    <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Base Line */}
                  <line 
                    x1={`${start.x}%`} y1={`${start.y}%`} 
                    x2={`${end.x}%`} y2={`${end.y}%`} 
                    stroke="rgba(79, 70, 229, 0.3)" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 8"
                  />
                  
                  {/* Animated Path Line */}
                  <line 
                    x1={`${start.x}%`} y1={`${start.y}%`} 
                    x2={`${end.x}%`} y2={`${end.y}%`} 
                    stroke="url(#pathGradient)" strokeWidth="4" strokeLinecap="round"
                    filter="url(#glow)"
                    className={`transition-all duration-1000 ease-in-out ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
                    strokeDasharray="1000"
                    strokeDashoffset={isAnimating ? 0 : 1000}
                    style={{ transition: 'stroke-dashoffset 2s ease-in-out' }}
                  />
                  
                  {/* Start Point Pin */}
                  <circle cx={`${start.x}%`} cy={`${start.y}%`} r="6" fill="#4f46e5" className="animate-pulse" />
                  
                  {/* End Point Pin (Destination) */}
                  <g transform={`translate(-12, -24)`}>
                    <svg x={`${end.x}%`} y={`${end.y}%`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md animate-bounce">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </g>
                </svg>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full h-full max-w-2xl border-2 border-dashed border-indigo-200 rounded-xl bg-indigo-50/50 flex flex-col items-center justify-center p-8 text-center">
            <MapPin size={48} className="text-indigo-400 mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-indigo-900 mb-2">
              {selectedFloor.name} Map
            </h3>
            <p className="text-sm text-indigo-700 max-w-md mx-auto opacity-80">
              The layout mapping for the Library is currently being processed. Please follow physical signage on this floor.
            </p>
          </div>
        )}
      </div>

      {/* Text-Based Directional Route Steps Layer */}
      {routeSteps && routeSteps.length > 0 && destination && (
        <div className="bg-white border-t border-gray-100 p-6 z-10">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
            <Search size={16} className="mr-2 text-indigo-500" />
            Tracking Path to {destination.name}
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
