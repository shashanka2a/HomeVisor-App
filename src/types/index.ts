export type AssetType = 'hvac' | 'water-heater' | 'furnace' | 'roof' | 'dishwasher';

export interface Asset {
  id: string;
  type: AssetType;
  manufacturer: string;
  modelNumber: string;
  serialNumber: string;
  manufactureDate: Date;
  age: number;
  averageLifespan: number;
  remainingLife: number;
  replacementCost: number;
  monthlySavings: number;
  status: 'good' | 'attention' | 'critical';
  image?: string;
}

export interface Service {
  id: string;
  name: string;
  category: 'routine' | 'technical' | 'inspection';
  description: string;
  price: number;
  duration: string;
  rating: number;
  reviewCount: number;
  image: string;
  provider: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: Date;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
  provider: string;
}


