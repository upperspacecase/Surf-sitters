import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ListingDetailScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'ListingDetail'>>();
  const { listings, toggleFavorite } = useApp();
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const listing = listings.find(l => l.id === route.params.listingId);
  if (!listing) return null;

  const onPhotoScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActivePhotoIndex(Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH));
  };

  const currencySymbol = listing.currency === 'EUR' ? '€' : listing.currency === 'USD' ? '$' : 'A$';

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Photo Gallery */}
        <View style={styles.photoSection}>
          <FlatList
            data={listing.photos}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={onPhotoScroll}
            scrollEventThrottle={16}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.photo} />
            )}
          />
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(listing.id)}
          >
            <Ionicons
              name={listing.isFavorited ? 'heart' : 'heart-outline'}
              size={24}
              color={listing.isFavorited ? colors.secondary : colors.text}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-outline" size={22} color={colors.text} />
          </TouchableOpacity>
          <View style={styles.photoCounter}>
            <Text style={styles.photoCounterText}>
              {activePhotoIndex + 1}/{listing.photos.length}
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Title & Location */}
          <Text style={styles.title}>{listing.title}</Text>
          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={colors.text} />
              <Text style={styles.rating}>
                {listing.rating.toFixed(1)} ({listing.reviewCount})
              </Text>
            </View>
            <Text style={styles.separator}>·</Text>
            <Text style={styles.location}>
              {listing.location.city}, {listing.location.country}
            </Text>
          </View>
          <Text style={styles.beachDistance}>
            {listing.location.distanceToBeach} to {listing.location.nearestSurfSpot}
          </Text>

          <View style={styles.divider} />

          {/* Host Info */}
          <TouchableOpacity
            style={styles.hostSection}
            onPress={() => navigation.navigate('HostProfile', { userId: listing.hostId })}
          >
            <Image source={{ uri: listing.host.avatar }} style={styles.hostAvatar} />
            <View style={styles.hostInfo}>
              <Text style={styles.hostName}>Hosted by {listing.host.name}</Text>
              <Text style={styles.hostMeta}>
                {listing.host.badges.map(b => b.name).join(' · ')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Pets Section */}
          <Text style={styles.sectionTitle}>Meet the pets</Text>
          {listing.pets.map(pet => (
            <View key={pet.id} style={styles.petCard}>
              <Image source={{ uri: pet.photo }} style={styles.petPhoto} />
              <View style={styles.petInfo}>
                <Text style={styles.petName}>
                  {pet.name} {pet.type === 'dog' ? '🐕' : '🐈'}
                </Text>
                <Text style={styles.petBreed}>
                  {pet.breed || pet.type} · {pet.age} year{pet.age !== 1 ? 's' : ''} old
                </Text>
                <Text style={styles.petDescription} numberOfLines={2}>
                  {pet.description}
                </Text>
                {pet.specialNeeds && (
                  <View style={styles.specialNeedsBadge}>
                    <Ionicons name="alert-circle" size={12} color={colors.warning} />
                    <Text style={styles.specialNeedsText}>{pet.specialNeeds}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>About this home</Text>
          <Text style={styles.description}>{listing.description}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Ionicons name="bed-outline" size={20} color={colors.text} />
              <Text style={styles.statText}>{listing.beds} bed{listing.beds !== 1 ? 's' : ''}</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="home-outline" size={20} color={colors.text} />
              <Text style={styles.statText}>{listing.bedrooms} bedroom{listing.bedrooms !== 1 ? 's' : ''}</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="water-outline" size={20} color={colors.text} />
              <Text style={styles.statText}>{listing.bathrooms} bath{listing.bathrooms !== 1 ? 's' : ''}</Text>
            </View>
            {listing.wifiSpeed && (
              <View style={styles.stat}>
                <Ionicons name="wifi-outline" size={20} color={colors.text} />
                <Text style={styles.statText}>{listing.wifiSpeed}</Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          {/* Surf Spots */}
          <Text style={styles.sectionTitle}>Nearby surf spots</Text>
          {listing.surfSpots.map((spot, i) => (
            <View key={i} style={styles.surfSpotRow}>
              <View style={styles.surfSpotIcon}>
                <Text style={styles.waveEmoji}>🏄</Text>
              </View>
              <View style={styles.surfSpotInfo}>
                <Text style={styles.surfSpotName}>{spot.name}</Text>
                <Text style={styles.surfSpotMeta}>
                  {spot.distance} · {spot.level} · Best: {spot.bestSeason}
                </Text>
              </View>
            </View>
          ))}

          <View style={styles.divider} />

          {/* Amenities */}
          <Text style={styles.sectionTitle}>What this place offers</Text>
          <View style={styles.amenitiesGrid}>
            {listing.amenities.map((amenity, i) => (
              <View key={i} style={styles.amenityRow}>
                <Ionicons
                  name={getAmenityIcon(amenity)}
                  size={20}
                  color={colors.text}
                />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          {/* House Rules */}
          <Text style={styles.sectionTitle}>House rules</Text>
          {listing.houseRules.map((rule, i) => (
            <View key={i} style={styles.ruleRow}>
              <Text style={styles.ruleBullet}>•</Text>
              <Text style={styles.ruleText}>{rule}</Text>
            </View>
          ))}

          <View style={styles.divider} />

          {/* Availability */}
          <Text style={styles.sectionTitle}>Availability</Text>
          {listing.availableDates.map((range, i) => (
            <View key={i} style={styles.dateRange}>
              <Ionicons name="calendar-outline" size={18} color={colors.primary} />
              <Text style={styles.dateRangeText}>
                {new Date(range.start).toLocaleDateString('en-GB', {
                  month: 'long',
                  day: 'numeric',
                })}{' '}
                –{' '}
                {new Date(range.end).toLocaleDateString('en-GB', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </Text>
            </View>
          ))}
          <Text style={styles.stayInfo}>
            Minimum stay: {listing.minStay} nights · Maximum: {listing.maxStay} nights
          </Text>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Bottom Booking Bar */}
      <SafeAreaView edges={['bottom']} style={styles.bookingBar}>
        <View style={styles.bookingBarContent}>
          <View>
            <Text style={styles.bookingPrice}>
              {currencySymbol}{listing.nightlyRate}
              <Text style={styles.bookingPriceUnit}> / night</Text>
            </Text>
            <Text style={styles.bookingDates}>
              Min {listing.minStay} nights
            </Text>
          </View>
          <TouchableOpacity
            style={styles.bookingButton}
            onPress={() => navigation.navigate('BookingRequest', { listingId: listing.id })}
          >
            <Text style={styles.bookingButtonText}>Request to sit</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

function getAmenityIcon(amenity: string): any {
  const lower = amenity.toLowerCase();
  if (lower.includes('wifi')) return 'wifi-outline';
  if (lower.includes('kitchen')) return 'restaurant-outline';
  if (lower.includes('pool')) return 'water-outline';
  if (lower.includes('ac') || lower.includes('air')) return 'snow-outline';
  if (lower.includes('wash')) return 'shirt-outline';
  if (lower.includes('garden')) return 'leaf-outline';
  if (lower.includes('board')) return 'boat-outline';
  if (lower.includes('shower')) return 'water-outline';
  if (lower.includes('bbq') || lower.includes('grill')) return 'flame-outline';
  if (lower.includes('bike')) return 'bicycle-outline';
  if (lower.includes('ocean') || lower.includes('view')) return 'eye-outline';
  if (lower.includes('terrace') || lower.includes('deck') || lower.includes('patio')) return 'sunny-outline';
  if (lower.includes('hammock')) return 'bed-outline';
  if (lower.includes('scooter')) return 'car-outline';
  if (lower.includes('train')) return 'train-outline';
  if (lower.includes('fan')) return 'refresh-outline';
  if (lower.includes('yoga')) return 'body-outline';
  return 'checkmark-circle-outline';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  photoSection: {
    position: 'relative',
  },
  photo: {
    width: SCREEN_WIDTH,
    height: 300,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  shareButton: {
    position: 'absolute',
    top: 50,
    right: spacing.lg + 44,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  photoCounter: {
    position: 'absolute',
    bottom: spacing.md,
    right: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  photoCounterText: {
    ...typography.small,
    color: colors.white,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    ...typography.bodyBold,
    color: colors.text,
  },
  separator: {
    color: colors.textSecondary,
  },
  location: {
    ...typography.body,
    color: colors.textSecondary,
    textDecorationLine: 'underline',
  },
  beachDistance: {
    ...typography.caption,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xl,
  },
  hostSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  hostInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  hostName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  hostMeta: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  petCard: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  petPhoto: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.sm,
  },
  petInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  petName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  petBreed: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  petDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 4,
  },
  specialNeedsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  specialNeedsText: {
    ...typography.small,
    color: colors.warning,
  },
  description: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statText: {
    ...typography.body,
    color: colors.text,
  },
  surfSpotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  surfSpotIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveEmoji: {
    fontSize: 20,
  },
  surfSpotInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  surfSpotName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  surfSpotMeta: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  amenitiesGrid: {
    gap: spacing.md,
  },
  amenityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  amenityText: {
    ...typography.body,
    color: colors.text,
  },
  ruleRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  ruleBullet: {
    ...typography.body,
    color: colors.textSecondary,
  },
  ruleText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  dateRange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dateRangeText: {
    ...typography.body,
    color: colors.text,
  },
  stayInfo: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  bookingBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bookingBarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  bookingPrice: {
    ...typography.h3,
    color: colors.text,
  },
  bookingPriceUnit: {
    ...typography.body,
    fontWeight: '400',
  },
  bookingDates: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  bookingButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
  },
  bookingButtonText: {
    ...typography.bodyBold,
    color: colors.white,
  },
});
