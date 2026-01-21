// Property Types

export type PropertyType =
  | 'villa'
  | 'apartment'
  | 'penthouse'
  | 'townhouse'
  | 'land';

export type PropertyStatus =
  | 'for-sale'
  | 'sold'
  | 'under-offer'
  | 'off-market';

export interface PropertyLocation {
  neighborhood: string;
  city: string;
  region: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  isApproximate: boolean;
}

export interface PropertyFeatures {
  interior: string[];
  exterior: string[];
  views: string[];
  amenities: string[];
}

export interface PropertyImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  isPrimary?: boolean;
}

export interface PropertyAgent {
  id: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  email: string;
  languages: string[];
}

export interface Property {
  id: string;
  slug: string;
  reference: string;
  title: string;
  headline: string;
  description: string;
  type: PropertyType;
  status: PropertyStatus;
  price: number;
  priceOnRequest: boolean;
  bedrooms: number;
  bathrooms: number;
  builtArea: number;
  plotArea?: number;
  yearBuilt?: number;
  location: PropertyLocation;
  features: PropertyFeatures;
  images: PropertyImage[];
  floorPlanUrl?: string;
  virtualTourUrl?: string;
  videoUrl?: string;
  agent: PropertyAgent;
  metaTitle: string;
  metaDescription: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  isFeatured: boolean;
  isNewListing: boolean;
  isPriceReduced: boolean;
}
