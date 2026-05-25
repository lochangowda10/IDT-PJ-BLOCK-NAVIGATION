// src/backend/RouteDatabase.js

// Represents the floors available in PJ Block
export const floors = [
  { id: 'gf', name: 'Ground Floor' },
  { id: 'f1', name: 'First Floor' },
  { id: 'f2', name: 'Second Floor' },
];

// List of available rooms to search
export const locations = [
  { id: 'room-101', name: 'Classroom 101', floorId: 'f1', type: 'Classroom' },
  { id: 'room-102', name: 'Classroom 102', floorId: 'f1', type: 'Classroom' },
  { id: 'lab-gf-1', name: 'Physics Lab', floorId: 'gf', type: 'Lab' },
  { id: 'seminar-hall', name: 'Main Seminar Hall', floorId: 'f2', type: 'Hall' },
  { id: 'staff-room', name: 'Staff Room', floorId: 'gf', type: 'Office' },
  { id: 'canteen', name: 'Canteen', floorId: 'gf', type: 'Food' },
];

// Mapping of starting points (defaulting to Main Entry) to destinations
export const routeDatabase = {
  'main-entry': {
    'room-101': [
      "From Main Entry, walk straight towards the central lobby.",
      "Take the left staircase to the First Floor.",
      "Turn left after exiting the staircase.",
      "Room 101 is the second door on your right."
    ],
    'room-102': [
      "From Main Entry, walk straight towards the central lobby.",
      "Take the left staircase to the First Floor.",
      "Turn left after exiting the staircase.",
      "Walk past Room 101, Room 102 is the next door on your right."
    ],
    'lab-gf-1': [
      "From Main Entry, take an immediate right.",
      "Walk down the corridor until the end.",
      "The Physics Lab is on your left."
    ],
    'seminar-hall': [
      "From Main Entry, walk to the central elevators.",
      "Take the elevator or main stairs to the Second Floor.",
      "Exit the elevator/stairs and turn right.",
      "The Main Seminar Hall double doors will be straight ahead."
    ],
    'staff-room': [
      "From Main Entry, proceed straight through the lobby.",
      "Take the corridor on the left, just before the stairs.",
      "The Staff Room is the first door on the left."
    ],
    'canteen': [
      "From Main Entry, exit the building from the back doors.",
      "Follow the covered walkway to the adjoining annex.",
      "The Canteen is located in the annex ground floor."
    ]
  }
};

// Helper function to get route steps
export const getRoute = (startId, endId) => {
  if (routeDatabase[startId] && routeDatabase[startId][endId]) {
    return routeDatabase[startId][endId];
  }
  return ["Path not found in database. Please ask for assistance at the reception."];
};
