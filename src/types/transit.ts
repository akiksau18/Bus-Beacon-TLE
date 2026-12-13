export type OccupancyLevel = 'Low' | 'Moderate' | 'High';

export type BusCategory = 'AC Electric' | 'AC Volvo' | 'Express';

export interface BusStop {
  id: string;
  name: string;
  shortName: string;
  area: string;
  coords: [number, number]; // [lat, lng]
}

export interface BusRoute {
  id: string;
  busNumber: string;
  name: string;
  category: BusCategory;
  operator: string;
  fareInr: number;
  stopIds: string[];
  /** Simulated progress along the route from 0 to 1 */
  initialProgress: number;
  /** Speed in progress-units per tick */
  speedPerTick: number;
  occupancy: OccupancyLevel;
  occupancyPercent: number;
  /** Base ETA in minutes to reach the first matching stop */
  baseEtaMinutes: number;
  nextHeadwayMinutes: number;
  vehicleReg: string;
}

export interface MatchedBus extends BusRoute {
  sourceStop: BusStop;
  destinationStop: BusStop;
  stopsBetween: BusStop[];
  etaToSourceMinutes: number;
  tripDurationMinutes: number;
  isDirect: boolean;
  /** Index of the bus's current simulated position along stopIds */
  currentStopFloatIndex: number;
  currentCoords: [number, number];
  nextStop: BusStop;
}

export interface TransitNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'alert' | 'arrival' | 'route' | 'system';
  read: boolean;
}
