import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Listing } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2;
const IMAGE_HEIGHT = 280;

interface ListingCardProps {
  listing: Listing;
  onPress: () => void;
  onFavorite: () => void;
  compact?: boolean;
}

export default function ListingCard({ listing, onPress, onFavorite, compact }: ListingCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWidth = compact ? 260 : CARD_WIDTH;
  const imageHeight = compact ? 200 : IMAGE_HEIGHT;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / cardWidth);
    setActiveIndex(index);
  };

  const petIcons = listing.pets.map(p => {
    switch (p.type) {
      case 'dog': return '🐕';
      case 'cat': return '🐈';
      case 'bird': return '🐦';
      case 'fish': return '🐟';
      case 'chicken': return '🐔';
      default: return '🐾';
    }
  }).join(' ');

  return (
    <TouchableOpacity
      style={[styles.container, compact && { width: cardWidth, marginRight: spacing.md }]}
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View style={[styles.imageContainer, { height: imageHeight }]}>
        <FlatList
          data={listing.photos}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={[styles.image, { width: cardWidth, height: imageHeight }]}
            />
          )}
        />
        <TouchableOpacity style={styles.favoriteButton} onPress={onFavorite}>
          <Ionicons
            name={listing.isFavorited ? 'heart' : 'heart-outline'}
            size={24}
            color={listing.isFavorited ? colors.secondary : colors.white}
          />
        </TouchableOpacity>
        {listing.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>New</Text>
          </View>
        )}
        {listing.photos.length > 1 && (
          <View style={styles.pagination}>
            {listing.photos.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === activeIndex && styles.dotActive,
                ]}
              />
            ))}
          </View>
        )}
      </View>
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.location} numberOfLines={1}>
            {listing.location.city}, {listing.location.country}
          </Text>
          {listing.rating > 0 && (
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color={colors.text} />
              <Text style={styles.rating}>
                {listing.reviewCount > 0 ? listing.rating.toFixed(1) : 'New'}
              </Text>
            </View>
          )}
        </View>
        <Text style={styles.title} numberOfLines={compact ? 1 : 2}>
          {listing.title}
        </Text>
        <Text style={styles.pets}>{petIcons} {listing.pets.map(p => p.name).join(', ')}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            <Text style={styles.priceAmount}>
              {listing.currency === 'EUR' ? '€' : listing.currency === 'USD' ? '$' : 'A$'}
              {listing.nightlyRate}
            </Text>
            {' '}/ night
          </Text>
          <Text style={styles.beds}>{listing.beds} bed{listing.beds !== 1 ? 's' : ''}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xxl,
  },
  imageContainer: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newBadge: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  newBadgeText: {
    ...typography.captionBold,
    color: colors.text,
  },
  pagination: {
    position: 'absolute',
    bottom: spacing.md,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    backgroundColor: colors.white,
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  info: {
    paddingTop: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  location: {
    ...typography.bodyBold,
    color: colors.text,
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    ...typography.body,
    color: colors.text,
  },
  title: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 2,
  },
  pets: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  price: {
    ...typography.body,
    color: colors.text,
  },
  priceAmount: {
    ...typography.bodyBold,
  },
  beds: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
