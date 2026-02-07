import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import SearchBar from '../components/SearchBar';
import CategoryTabs from '../components/CategoryTabs';
import ListingCard from '../components/ListingCard';
import DestinationCard from '../components/DestinationCard';
import { destinations } from '../data/mockData';
import { colors, spacing, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ExploreScreen() {
  const navigation = useNavigation<Nav>();
  const { listings, toggleFavorite, bookings } = useApp();

  const upcomingBooking = bookings.find(
    b => b.status === 'confirmed' && new Date(b.startDate) > new Date()
  );

  const daysUntilTrip = upcomingBooking
    ? Math.ceil(
        (new Date(upcomingBooking.startDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        {/* Search Bar */}
        <View style={styles.searchSection}>
          <SearchBar onPress={() => navigation.navigate('Search')} />
        </View>

        {/* Category Tabs */}
        <CategoryTabs />

        {/* Upcoming Trip Banner */}
        {upcomingBooking && daysUntilTrip !== null && (
          <TouchableOpacity
            style={styles.tripBanner}
            onPress={() =>
              navigation.navigate('ListingDetail', { listingId: upcomingBooking.listingId })
            }
            activeOpacity={0.9}
          >
            <View style={styles.tripBannerContent}>
              <Text style={styles.tripBannerTitle}>
                View details of your {upcomingBooking.listing.location.city} trip
              </Text>
              <Text style={styles.tripBannerDates}>
                {new Date(upcomingBooking.startDate).toLocaleDateString('en-GB', {
                  month: 'short',
                  day: 'numeric',
                })}{' '}
                –{' '}
                {new Date(upcomingBooking.endDate).toLocaleDateString('en-GB', {
                  month: 'short',
                  day: 'numeric',
                })}{' '}
                · {upcomingBooking.pets.length} pet
                {upcomingBooking.pets.length !== 1 ? 's' : ''} {'  >'}
              </Text>
            </View>
            <View style={styles.countdown}>
              <Text style={styles.countdownLabel}>STARTS IN</Text>
              <Text style={styles.countdownNumber}>{daysUntilTrip}</Text>
              <Text style={styles.countdownLabel}>DAYS</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Recently Viewed */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recently viewed</Text>
            <Text style={styles.seeAll}>{'>'}</Text>
          </TouchableOpacity>
          <FlatList
            data={listings.slice(0, 4)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <ListingCard
                listing={item}
                compact
                onPress={() => navigation.navigate('ListingDetail', { listingId: item.id })}
                onFavorite={() => toggleFavorite(item.id)}
              />
            )}
          />
        </View>

        {/* Explore Surf Destinations */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore surf destinations</Text>
            <Text style={styles.seeAll}>{'>'}</Text>
          </TouchableOpacity>
          <FlatList
            data={destinations}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <DestinationCard
                destination={item}
                size="large"
                onPress={() => navigation.navigate('DestinationGuide', { destinationId: item.id })}
              />
            )}
          />
        </View>

        {/* All Listings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pet sits near the waves</Text>
          <Text style={styles.sectionSubtitle}>
            Affordable accommodation + happy pets worldwide
          </Text>
        </View>

        <View style={styles.listingsSection}>
          {listings.map(listing => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onPress={() => navigation.navigate('ListingDetail', { listingId: listing.id })}
              onFavorite={() => toggleFavorite(listing.id)}
            />
          ))}
        </View>

        {/* Map CTA */}
        <TouchableOpacity
          style={styles.mapCta}
          onPress={() => navigation.navigate('MapView')}
          activeOpacity={0.9}
        >
          <Text style={styles.mapCtaText}>Show map</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  searchSection: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    backgroundColor: colors.white,
  },
  tripBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tripBannerContent: {
    flex: 1,
  },
  tripBannerTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: 4,
  },
  tripBannerDates: {
    ...typography.body,
    color: colors.textSecondary,
  },
  countdown: {
    alignItems: 'center',
    backgroundColor: '#E8D5B7',
    borderRadius: 12,
    padding: spacing.md,
    minWidth: 70,
    borderWidth: 2,
    borderColor: '#C4A882',
  },
  countdownLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: '#8B6914',
    letterSpacing: 0.5,
  },
  countdownNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#8B4513',
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.text,
  },
  sectionSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: spacing.md,
  },
  seeAll: {
    ...typography.h3,
    color: colors.text,
  },
  horizontalList: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  listingsSection: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  mapCta: {
    alignSelf: 'center',
    backgroundColor: colors.text,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: 24,
    marginTop: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  mapCtaText: {
    ...typography.bodyBold,
    color: colors.white,
  },
});
