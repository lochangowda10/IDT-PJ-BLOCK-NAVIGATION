import groundFloorImg from '../assets/maps/ground floor.jpeg';
import secondFloorImg from '../assets/maps/2nd floor.jpeg';
import thirdFloorImg from '../assets/maps/3rd floor.jpeg';
import fourthFloorImg from '../assets/maps/4th floor.jpeg';

export const floors = [
  { id: 'gf', name: 'Ground Floor', image: groundFloorImg },
  { id: 'f1', name: 'First Floor - Library', image: null }, // Library placeholder
  { id: 'f2', name: 'Second Floor', image: secondFloorImg },
  { id: 'f3', name: 'Third Floor', image: thirdFloorImg },
  { id: 'f4', name: 'Fourth Floor', image: fourthFloorImg },
];

export const locations = [
  // Ground Floor
  { id: 'auditorium-1', name: 'Auditorium 1', floorId: 'gf', type: 'Hall', coords: { x: 50, y: 55 } },
  { id: 'auditorium-2', name: 'Auditorium 2', floorId: 'gf', type: 'Hall', coords: { x: 25, y: 55 } },
  { id: 'reception', name: 'Waiting / Reception', floorId: 'gf', type: 'Office', coords: { x: 75, y: 40 } },
  { id: 'board-room-40', name: '40 Cap Board Room', floorId: 'gf', type: 'Office', coords: { x: 80, y: 65 } },
  
  // First Floor
  { id: 'library-main', name: 'Library Main Hall', floorId: 'f1', type: 'Library', coords: { x: 50, y: 50 } },

  // Second Floor
  { id: 'room-201', name: 'Classroom 201', floorId: 'f2', type: 'Classroom', coords: { x: 30, y: 60 } },
  { id: 'room-202', name: 'Classroom 202', floorId: 'f2', type: 'Classroom', coords: { x: 20, y: 60 } },
  { id: 'room-208', name: 'Classroom 208', floorId: 'f2', type: 'Classroom', coords: { x: 15, y: 20 } },
  { id: 'room-210', name: 'Classroom 210', floorId: 'f2', type: 'Classroom', coords: { x: 35, y: 30 } },
  { id: 'room-215', name: 'Classroom 215', floorId: 'f2', type: 'Classroom', coords: { x: 85, y: 35 } },

  // Third Floor
  { id: 'room-301', name: 'Classroom 301', floorId: 'f3', type: 'Classroom', coords: { x: 10, y: 70 } },
  { id: 'room-302', name: 'Classroom 302', floorId: 'f3', type: 'Classroom', coords: { x: 10, y: 60 } },
  { id: 'room-306', name: 'Classroom 306', floorId: 'f3', type: 'Classroom', coords: { x: 10, y: 20 } },
  { id: 'seminar-300', name: 'Seminar 120 Capacity', floorId: 'f3', type: 'Hall', coords: { x: 60, y: 25 } },

  // Fourth Floor
  { id: 'room-401', name: 'Classroom 401', floorId: 'f4', type: 'Classroom', coords: { x: 10, y: 75 } },
  { id: 'room-402', name: 'Classroom 402', floorId: 'f4', type: 'Classroom', coords: { x: 10, y: 65 } },
  { id: 'room-408', name: 'Classroom 408', floorId: 'f4', type: 'Classroom', coords: { x: 90, y: 40 } },
  { id: 'pg-lab-10', name: 'PG Lab 10', floorId: 'f4', type: 'Lab', coords: { x: 40, y: 25 } },
  { id: 'seminar-400', name: 'Seminar 150 Capacity', floorId: 'f4', type: 'Hall', coords: { x: 60, y: 25 } },
];

// Base entry points for each floor (approximate stairs/elevator center location on the map)
export const entryPoints = {
  'gf': { x: 60, y: 80 }, 
  'f1': { x: 50, y: 80 },
  'f2': { x: 42, y: 55 },
  'f3': { x: 42, y: 55 },
  'f4': { x: 42, y: 55 },
};

export const getRoute = (startId, endId) => {
  // We don't need text directions anymore as we are doing visual tracking!
  // But we can return some descriptive text as well.
  return [
    "Follow the highlighted route on the map.",
    "The glowing dot shows your real-time path to the destination."
  ];
};
