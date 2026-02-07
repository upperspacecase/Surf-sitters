import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { destinations, listings } from '../data/mockData';
import { useApp } from '../context/AppContext';
import ListingCard from '../components/ListingCard';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function DestinationGuideScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'DestinationGuide'>>();
  const { toggleFavorite } = useApp();

  const destination = destinations.find(d => d.id === route.params.destinationId);
  if (!destination) return null;

  const destListings = listings.filter(
    l => l.location.city.toLowerCase() === destination.name.toLowerCase() ||
         l.location.country.toLowerCase() === destination.country.toLowerCase()
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: destination.image }} style={styles.heroImage} />
          <View style={styles.heroOverlay} />
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{destination.name}</Text>
            <Text style={styles.heroCountry}>{destination.country}</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Quick Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="home-outline" size={20} color={colors.primary} />
              <Text style={styles.statNumber}>{destination.listingCount}</Text>
              <Text style={styles.statLabel}>Homes</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="cash-outline" size={20} color={colors.primary} />
              <Text style={styles.statNumber}>€{destination.avgNightlyRate}</Text>
              <Text style={styles.statLabel}>Avg/night</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="sunny-outline" size={20} color={colors.primary} />
              <Text style={styles.statNumber}>{destination.bestSeason.split('-')[0] || destination.bestSeason}</Text>
              <Text style={styles.statLabel}>Best season</Text>
            </View>
          </View>

          {/* About */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About {destination.name}</Text>
            <Text style={styles.description}>{destination.description}</Text>
          </View>

          {/* Surf Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Surf conditions</Text>
            <View style={styles.surfInfoGrid}>
              <View style={styles.surfInfoItem}>
                <Text style={styles.surfInfoLabel}>Best season</Text>
                <Text style={styles.surfInfoValue}>{destination.bestSeason}</Text>
              </View>
              <View style={styles.surfInfoItem}>
                <Text style={styles.surfInfoLabel}>Wave types</Text>
                <Text style={styles.surfInfoValue}>Beach & point breaks</Text>
              </View>
              <View style={styles.surfInfoItem}>
                <Text style={styles.surfInfoLabel}>Levels</Text>
                <Text style={styles.surfInfoValue}>Beginner to advanced</Text>
              </View>
              <View style={styles.surfInfoItem}>
                <Text style={styles.surfInfoLabel}>Water temp</Text>
                <Text style={styles.surfInfoValue}>18-24°C</Text>
              </View>
            </View>
          </View>

          {/* Cost of Living */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cost of living</Text>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>SurfSit accommodation</Text>
              <Text style={styles.costValue}>€{destination.avgNightlyRate}/night</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Airbnb comparison</Text>
              <Text style={[styles.costValue, { textDecorationLine: 'line-through', color: colors.textSecondary }]}>
                €{destination.avgNightlyRate * 4}/night
              </Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Meal out</Text>
              <Text style={styles.costValue}>€5-15</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Coffee</Text>
              <Text style={styles.costValue}>€1-3</Text>
            </View>
            <View style={styles.costRow}>
              <Text style={styles.costLabel}>Surf lesson</Text>
              <Text style={styles.costValue}>€25-40</Text>
            </View>
          </View>

          {/* Listings */}
          {destListings.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                Available homes in {destination.name}
              </Text>
              {destListings.map(listing => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  onPress={() => navigation.navigate('ListingDetail', { listingId: listing.id })}
                  onFavorite={() => toggleFavorite(listing.id)}
                />
              ))}
            </View>
          )}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  heroContainer: { position: 'relative', height: 250 },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
  backButton: {
    position: 'absolute', top: spacing.lg, left: spacing.lg,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)', alignItems: 'center', justifyContent: 'center',
  },
  heroContent: {
    position: 'absolute', bottom: spacing.xl, left: spacing.lg,
  },
  heroTitle: { fontSize: 32, fontWeight: '800', color: colors.white },
  heroCountry: { ...typography.h3, color: 'rgba(255,255,255,0.9)' },
  content: { padding: spacing.lg },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl },
  statCard: {
    flex: 1, alignItems: 'center', padding: spacing.md,
    backgroundColor: colors.surface, borderRadius: borderRadius.sm,
  },
  statNumber: { ...typography.h3, color: colors.text, marginTop: spacing.xs },
  statLabel: { ...typography.small, color: colors.textSecondary },
  section: { marginBottom: spacing.xxl },
  sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  description: { ...typography.body, color: colors.text, lineHeight: 22 },
  surfInfoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  surfInfoItem: {
    width: '48%', padding: spacing.md,
    backgroundColor: colors.primaryLight, borderRadius: borderRadius.sm,
  },
  surfInfoLabel: { ...typography.small, color: colors.primaryDark },
  surfInfoValue: { ...typography.bodyBold, color: colors.text, marginTop: 2 },
  costRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  costLabel: { ...typography.body, color: colors.text },
  costValue: { ...typography.bodyBold, color: colors.text },
});
