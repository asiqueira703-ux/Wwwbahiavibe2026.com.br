
export enum Category {
  HOTEL = 'Hotel',
  RESORT = 'Resort',
  TRANSFER = 'Transfer',
  CARNIVAL = 'Carnaval',
  PACKAGE = 'Pacote',
  BEACH_CLUB = 'Beach Club'
}

export type Currency = 'BRL' | 'USD' | 'EUR';
export type Language = 'pt' | 'en' | 'es' | 'fr' | 'de';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface BahiaLocation {
  id: string;
  name: string;
  region: 'Salvador' | 'Lauro de Freitas' | 'Linha Verde' | 'Ilhas';
  description: string;
  imageUrl: string;
  galleryUrls?: string[];
  pricePerNight?: number;
  dayUsePrice?: number;
  stars?: 3 | 4 | 5;
  rating: number;
  reviewsCount: number;
  category: Category;
  features: string[];
  coordinates: Coordinates;
  bookingLink: string;
  officialBookingLink: string;
  transferLink?: string;
  instagramLink?: string;
  isSponsored?: boolean;
  inventoryCount?: number;
  trendingNow?: boolean;
  conversionRate?: number;
}

export interface Camarote {
  id: string;
  name: string;
  circuit: 'Barra-Ondina' | 'Campo Grande' | 'Piedade/Centro';
  locationDetail: string;
  capacity: number;
  size: number;
  days: string[];
  price: number;
  lote?: number;
  services: string[];
  characteristics: string[];
  imageUrl: string;
  purchaseLink: string;
  instagramLink?: string;
  hasHotelIntegration: boolean;
  coordinates: Coordinates;
  commissionRate: number;
}

export interface Payout {
  id: string;
  amount: number;
  date: string;
  status: 'Concluído' | 'Processando' | 'Agendado';
  method: 'PIX' | 'TED' | 'Swift' | 'PayPal' | 'Stripe';
  destination: string;
  currency: Currency;
}

export interface Ambassador {
  id: string;
  name: string;
  avatar: string;
  leads: number;
  revenue: number;
  conversionRate: number;
  location: string;
  tier: 'Gold' | 'Silver' | 'Bronze';
}

export interface LeadMetadata {
  location: {
    country: string;
    state?: string;
    city?: string;
  };
  device: string;
  source: string;
  currency_context: Currency;
}

export interface PartnerLead {
  partner: string;
  timestamp: string;
  type: string;
  metadata: LeadMetadata;
}

export interface GlobalTrendData {
  region: string;
  interestLevel: number; 
  growth: number;
  topOriginCountries: string[];
}
