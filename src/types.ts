export interface Product {
  id: string;
  nameKg: string;
  nameRu: string;
  tagKg: string;
  tagRu: string;
  price: number;
  weight: string;
  descriptionKg: string;
  descriptionRu: string;
  ingredientsKg: string;
  ingredientsRu: string;
  image: string;
  benefitsKg: string[];
  benefitsRu: string[];
  nutrition: {
    protein: string;
    fat: string;
    carbs: string;
    kcal: number;
  };
  altitude: string;
  regionKg: string;
  regionRu: string;
  regionKey: string; // for map highlighting
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DeliveryDetails {
  name: string;
  phone: string;
  address: string;
  city: string; // "Бишкек", "Ош", "Джалал-Абад", "Каракол", etc.
  district: string; // Specific area
  deliveryType: 'standard' | 'express' | 'eco';
  paymentMethod: 'cash' | 'mbank' | 'elsom' | 'card';
  timeSlot: string;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  delivery: DeliveryDetails;
  total: number;
  deliveryCost: number;
  timestamp: string;
  status: 'pending' | 'confirmed' | 'delivering' | 'completed';
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  textKg: string;
  textRu: string;
  date: string;
  productNameKg: string;
  productNameRu: string;
  verified: boolean;
}
