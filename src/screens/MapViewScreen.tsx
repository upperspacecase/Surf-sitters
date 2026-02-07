import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList, Listing } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Map pin positions (simulated - in production would use react-native-maps)
const mapRegions = [
  { name: 'Europe', listings: ['l1', 'l8'], center: { x: 0.48, y: 0.28 } },
  { name: 'Africa', listings: ['l4'], center: { x: 0.45, y: 0.38 } },
  { name: 'SE Asia', listings: ['l2'], center: { x: 0.75, y: 0.42 } },
  { name: 'Central America', listings: ['l3', 'l7'], center: { x: 0.2, y: 0.4 } },
  { name: 'Mexico', listings: ['l6'], center: { x: 0.15, y: 0.35 } },
  { name: 'Australia', listings: ['l5'], center: { x: 0.82, y: 0.62 } },
];

export default function MapViewScreen() {
  const navigation = useNavigation<Nav>();
  const { listings, toggleFavorite } = useApp();
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Map view</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Simulated Map */}
      <View style={styles.mapContainer}>
        <View style={styles.mapBackground}>
          {/* World map simulation with pins */}
          <Text style={styles.mapPlaceholder}>🌊 Surf destinations worldwide</Text>

          {mapRegions.map((region, i) => {
            const regionListings = listings.filter(l => region.listings.includes(l.id));
            if (regionListings.length === 0) return null;

            return (
              <TouchableOpacity
                key={i}
                style={[
                  styles.mapPin,
                  {
                    left: `${region.center.x * 100}%` as any,
                    top: `${region.center.y * 100}%` as any,
                  },
                  selectedListing && region.listings.includes(selectedListing.id) && styles.mapPinActive,
                ]}
                onPress={() => setSelectedListing(regionListings[0])}
              >
                <Text style={styles.mapPinText}>
                  {regionListings.length > 1
                    ? `${regionListings.length}`
                    : `€${regionListings[0].nightlyRate}`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Bottom Listing Cards */}
      <View style={styles.listingsContainer}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listingsScroll}
        >
          {listings.map(listing => {
            const currencySymbol = listing.currency === 'EUR' ? '€' : listing.currency === 'USD' ? '$' : 'A$';
            return (
              <TouchableOpacity
                key={listing.id}
                style={styles.listingCard}
                onPress={() => navigation.navigate('ListingDetail', { listingId: listing.id })}
                activeOpacity={0.95}
              >
                <Image source={{ uri: listing.photos[0] }} style={styles.listingImage} />
                <View style={styles.listingInfo}>
                  <View style={styles.listingHeader}>
                    <Text style={styles.listingLocation} numberOfLines={1}>
                      {listing.location.city}, {listing.location.country}
                    </Text>
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={12} color={colors.text} />
                      <Text style={styles.ratingText}>{listing.rating.toFixed(1)}</Text>
                    </View>
                  </View>
                  <Text style={styles.listingTitle} numberOfLines={1}>{listing.title}</Text>
                  <Text style={styles.listingPets}>
                    {listing.pets.map(p => p.type === 'dog' ? '🐕' : '🐈').join(' ')} {listing.pets.map(p => p.name).join(', ')}
                  </Text>
                  <Text style={styles.listingPrice}>
                    <Text style={styles.priceAmount}>{currencySymbol}{listing.nightlyRate}</Text> / night
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.favButton}
                  onPress={() => toggleFavorite(listing.id)}
                >
                  <Ionicons
                    name={listing.isFavorited ? 'heart' : 'heart-outline'}
                    size={20}
                    color={listing.isFavorited ? colors.secondary : colors.textSecondary}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {},
  headerTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  mapContainer: {
    flex: 1,
  },
  mapBackground: {
    flex: 1,
    backgroundColor: '#E8F4F8',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholder: {
    ...typography.h2,
    color: colors.primary,
    opacity: 0.3,
  },
  mapPin: {
    position: 'absolute',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 2,
    borderColor: colors.white,
  },
  mapPinActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  mapPinText: {
    ...typography.captionBold,
    color: colors.text,
  },
  listingsContainer: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.md,
  },
  listingsScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  listingCard: {
    width: SCREEN_WIDTH - spacing.lg * 2,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginRight: spacing.md,
  },
  listingImage: {
    width: 110,
    height: 110,
    resizeMode: 'cover',
  },
  listingInfo: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listingLocation: {
    ...typography.captionBold,
    color: colors.text,
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    ...typography.caption,
    color: colors.text,
  },
  listingTitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  listingPets: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: 2,
  },
  listingPrice: {
    ...typography.caption,
    color: colors.text,
    marginTop: 4,
  },
  priceAmount: {
    ...typography.captionBold,
  },
  favButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
});
