export interface MenuItem {
  id: string;
  name: string;
  nameEs: string;
  category: 'paellas' | 'tapas' | 'seafood' | 'pastas' | 'desserts' | 'drinks';
  price: number;
  description: string;
  descriptionEs: string;
  image: string;
  popular?: boolean;
  chefSpecial?: boolean;
  dietary: {
    isGlutenFree?: boolean;
    isVegetarian?: boolean;
    isVegan?: boolean;
    hasSeafood?: boolean;
    isSpicy?: boolean;
  };
  servings?: string;
  prepTimeMinutes?: number;
  pairingNote?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  authorSubtitle?: string;
  avatar?: string;
  rating: number;
  date: string;
  content: string;
  tags?: string[];
  photosCount?: number;
  likesCount?: number;
  ownerReply?: {
    date: string;
    text: string;
  };
  verified?: boolean;
}

export interface ReservationData {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'terrace' | 'indoor' | 'bar';
  occasion?: string;
  specialRequests?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
  selectedOption?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'all' | 'paella' | 'tapas' | 'seafood' | 'drinks' | 'vibe';
  imageUrl: string;
  caption: string;
}

export interface PopularTimeData {
  hour: string;
  busyLevel: number; // 0 to 100
  label?: string;
}
