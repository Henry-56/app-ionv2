export type RiskLevel = 'low' | 'medium' | 'high';

export interface Sensor {
  id: string;
  name: string;
  lat: number;
  lng: number;
  gasLevels: {
    methane: number;
    ammonia: number;
    h2s: number;
  };
  lastUpdate: string;
  status: 'active' | 'inactive';
}

export interface Truck {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: 'routing' | 'collecting' | 'full';
  path: [number, number][];
  currentPathIndex: number;
}

export interface TrashSpot {
  id: string;
  lat: number;
  lng: number;
  risk: RiskLevel;
  description: string;
  responsible: string;
}

// Huancayo Center: -12.0651, -75.2048

export const initialSensors: Sensor[] = [
  {
    id: 'S1',
    name: 'Sensor Mercado Central',
    lat: -12.067,
    lng: -75.210,
    gasLevels: { methane: 12, ammonia: 5, h2s: 2 },
    lastUpdate: new Date().toISOString(),
    status: 'active'
  },
  {
    id: 'S2',
    name: 'Sensor Parque Huamanmarca',
    lat: -12.068,
    lng: -75.205,
    gasLevels: { methane: 45, ammonia: 15, h2s: 8 },
    lastUpdate: new Date().toISOString(),
    status: 'active'
  },
  {
    id: 'S3',
    name: 'Sensor Terminal Terrestre',
    lat: -12.055,
    lng: -75.220,
    gasLevels: { methane: 8, ammonia: 2, h2s: 1 },
    lastUpdate: new Date().toISOString(),
    status: 'active'
  }
];

export const initialTrucks: Truck[] = [
  {
    id: 'T1',
    name: 'Camión 01 - Zona Centro',
    lat: -12.060,
    lng: -75.200,
    status: 'routing',
    currentPathIndex: 0,
    path: [
      [-12.060, -75.200],
      [-12.065, -75.205],
      [-12.070, -75.210],
      [-12.065, -75.215],
      [-12.060, -75.210],
      [-12.060, -75.200]
    ]
  }
];

export const initialTrashSpots: TrashSpot[] = [
  {
    id: 'Z1',
    lat: -12.0685,
    lng: -75.206,
    risk: 'high',
    description: 'Acumulación crítica en esquina Jr. Giráldez',
    responsible: 'MPH - Gerencia de Servicios Públicos'
  },
  {
    id: 'Z2',
    lat: -12.062,
    lng: -75.215,
    risk: 'medium',
    description: 'Punto intermedio Av. Huancavelica',
    responsible: 'MPH - Unidad de Fiscalización'
  },
  {
    id: 'Z3',
    lat: -12.058,
    lng: -75.210,
    risk: 'high',
    description: 'Foco infeccioso detectado cerca de centro de salud',
    responsible: 'DIRESA Junín / Salud Ambiental'
  }
];
