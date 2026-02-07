export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  isHost: boolean;
  isSitter: boolean;
  isVerified: boolean;
  memberSince: string;
  responseRate: number;
  responseTime: string;
  languages: string[];
  badges: Badge[];
  reviews: Review[];
  rating: number;
  reviewCount: number;
  instagramHandle?: string;
  subscriptionActive?: boolean;
  subscriptionExpiry?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'fish' | 'reptile' | 'chicken' | 'other';
  breed?: string;
  age: number;
  description: string;
  photo: string;
  specialNeeds?: string;
  feedingSchedule?: string;
  walkSchedule?: string;
  vetInfo?: string;
}

export interface Listing {
  id: string;
  hostId: string;
  host: User;
  title: string;
  description: string;
  location: ListingLocation;
  photos: string[];
  pets: Pet[];
  amenities: string[];
  houseRules: string[];
  nightlyRate: number;
  currency: string;
  minStay: number;
  maxStay: number;
  availableDates: DateRange[];
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isFavorited: boolean;
  surfSpots: SurfSpot[];
  createdAt: string;
  beds: number;
  bedrooms: number;
  bathrooms: number;
  wifiSpeed?: string;
  petCareInstructions?: string;
}

export interface ListingLocation {
  city: string;
  region?: string;
  country: string;
  latitude: number;
  longitude: number;
  distanceToBeach?: string;
  nearestSurfSpot?: string;
}

export interface SurfSpot {
  name: string;
  distance: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'all';
  bestSeason: string;
}

export interface DateRange {
  start: string;
  end: string;
}

export interface Booking {
  id: string;
  listingId: string;
  listing: Listing;
  sitterId: string;
  sitter: User;
  hostId: string;
  host: User;
  startDate: string;
  endDate: string;
  nightlyRate: number;
  totalNights: number;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  message: string;
  createdAt: string;
  pets: Pet[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image' | 'booking_request' | 'booking_confirmation';
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  listingId?: string;
  listing?: Listing;
}

export interface Review {
  id: string;
  authorId: string;
  author: User;
  targetId: string;
  listingId?: string;
  rating: number;
  text: string;
  date: string;
  type: 'host_review' | 'sitter_review';
}

export interface SearchFilters {
  destination: string;
  startDate?: string;
  endDate?: string;
  petType?: Pet['type'][];
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  surfLevel?: SurfSpot['level'];
  amenities?: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  listingCount: number;
  avgNightlyRate: number;
  bestSeason: string;
  description: string;
  latitude: number;
  longitude: number;
}

export type RootStackParamList = {
  MainTabs: undefined;
  ListingDetail: { listingId: string };
  Search: undefined;
  ChatDetail: { conversationId: string };
  HostProfile: { userId: string };
  CreateListing: undefined;
  EditListing: { listingId: string };
  BookingRequest: { listingId: string };
  MapView: undefined;
  Settings: undefined;
  Subscription: undefined;
  DestinationGuide: { destinationId: string };
};

export type TabParamList = {
  Explore: undefined;
  Wishlists: undefined;
  Trips: undefined;
  Messages: undefined;
  Profile: undefined;
};
