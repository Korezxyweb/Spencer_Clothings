export type ProductCategory =
  | 'all'
  | 'royal_agbada'
  | 'senator_wear'
  | 'ankara_designs'
  | 'dansiki'
  | 'twopiece_sets'
  | 'vintage_tops'
  | 'yoruba_fila';

export interface CategoryInfo {
  id: ProductCategory;
  label: string;
  subtitle: string;
  startingPrice: number;
  startingPriceFormatted: string;
  description: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: ProductCategory;
  price: number;
  priceFormatted: string;
  startingPriceFormatted?: string;
  image: string;
  additionalImages?: string[];
  description: string;
  fabricDetails: string;
  embroideryType: string;
  occasions: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  isFeatured?: boolean;
  badge?: string;
  rating: number;
  reviewsCount: number;
  leadTime: string;
}

export interface MeasurementProfile {
  fullName: string;
  phoneNumber: string;
  whatsappNumber: string;
  email: string;
  occasionDate: string;
  preferredGarment: ProductCategory;
  unit: 'inches' | 'cm';
  // Top / Agbada / Senator / Dansiki
  chest: string;
  shoulder: string;
  sleeveLength: string;
  shirtLength: string;
  neck: string;
  bicep: string;
  agbadaLength?: string;
  agbadaSpan?: string;
  // Trouser / Bottom
  waist: string;
  hip: string;
  thigh: string;
  trouserLength: string;
  inseam: string;
  ankle: string;
  // Headwear
  filaCapCircumference: string;
  // Extra notes
  fabricPreference: string;
  customNotes: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
  selectedSize: string;
  selectedColor?: string;
  customNotes?: string;
  hasCustomMeasurements?: boolean;
}
