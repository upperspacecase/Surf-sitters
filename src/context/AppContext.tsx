import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Listing, Booking, Conversation, SearchFilters, User } from '../types';
import { currentUser, listings as mockListings, bookings as mockBookings, conversations as mockConversations } from '../data/mockData';

interface AppContextType {
  user: User;
  listings: Listing[];
  bookings: Booking[];
  conversations: Conversation[];
  favorites: string[];
  searchFilters: SearchFilters;
  toggleFavorite: (listingId: string) => void;
  setSearchFilters: (filters: SearchFilters) => void;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (bookingId: string, status: Booking['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User>(currentUser);
  const [listings, setListings] = useState<Listing[]>(mockListings);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [conversations] = useState<Conversation[]>(mockConversations);
  const [favorites, setFavorites] = useState<string[]>(
    mockListings.filter(l => l.isFavorited).map(l => l.id)
  );
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({ destination: '' });

  const toggleFavorite = (listingId: string) => {
    setFavorites(prev =>
      prev.includes(listingId)
        ? prev.filter(id => id !== listingId)
        : [...prev, listingId]
    );
    setListings(prev =>
      prev.map(l =>
        l.id === listingId ? { ...l, isFavorited: !l.isFavorited } : l
      )
    );
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [...prev, booking]);
  };

  const updateBookingStatus = (bookingId: string, status: Booking['status']) => {
    setBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        listings,
        bookings,
        conversations,
        favorites,
        searchFilters,
        toggleFavorite,
        setSearchFilters,
        addBooking,
        updateBookingStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
