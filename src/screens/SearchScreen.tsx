import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { destinations } from '../data/mockData';
import ListingCard from '../components/ListingCard';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const petTypes = [
  { id: 'dog', label: 'Dogs', icon: '🐕' },
  { id: 'cat', label: 'Cats', icon: '🐈' },
  { id: 'any', label: 'Any pet', icon: '🐾' },
];

const priceRanges = [
  { id: 'budget', label: 'Under €20/night', min: 0, max: 20 },
  { id: 'mid', label: '€20-30/night', min: 20, max: 30 },
  { id: 'any', label: 'Any price', min: 0, max: 999 },
];

const surfLevels = [
  { id: 'beginner', label: 'Beginner waves' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'all', label: 'All levels' },
];

export default function SearchScreen() {
  const navigation = useNavigation<Nav>();
  const { listings, toggleFavorite } = useApp();
  const [query, setQuery] = useState('');
  const [selectedPetType, setSelectedPetType] = useState('any');
  const [selectedPrice, setSelectedPrice] = useState('any');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [showResults, setShowResults] = useState(false);

  const filteredListings = listings.filter(l => {
    if (query && !l.location.city.toLowerCase().includes(query.toLowerCase()) &&
        !l.location.country.toLowerCase().includes(query.toLowerCase()) &&
        !l.title.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    if (selectedPetType !== 'any' && !l.pets.some(p => p.type === selectedPetType)) {
      return false;
    }
    const priceRange = priceRanges.find(p => p.id === selectedPrice);
    if (priceRange && selectedPrice !== 'any') {
      if (l.nightlyRate < priceRange.min || l.nightlyRate > priceRange.max) return false;
    }
    if (selectedLevel !== 'all' && !l.surfSpots.some(s => s.level === selectedLevel || s.level === 'all')) {
      return false;
    }
    return true;
  });

  const filteredDestinations = destinations.filter(d =>
    !query || d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={18} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Where do you want to surf?"
            placeholderTextColor={colors.textLight}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Filter Chips */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Pet type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipRow}>
              {petTypes.map(pt => (
                <TouchableOpacity
                  key={pt.id}
                  style={[styles.chip, selectedPetType === pt.id && styles.chipActive]}
                  onPress={() => setSelectedPetType(pt.id)}
                >
                  <Text style={styles.chipIcon}>{pt.icon}</Text>
                  <Text style={[styles.chipText, selectedPetType === pt.id && styles.chipTextActive]}>
                    {pt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <Text style={[styles.filterLabel, { marginTop: spacing.md }]}>Price range</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipRow}>
              {priceRanges.map(pr => (
                <TouchableOpacity
                  key={pr.id}
                  style={[styles.chip, selectedPrice === pr.id && styles.chipActive]}
                  onPress={() => setSelectedPrice(pr.id)}
                >
                  <Text style={[styles.chipText, selectedPrice === pr.id && styles.chipTextActive]}>
                    {pr.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <Text style={[styles.filterLabel, { marginTop: spacing.md }]}>Surf level</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chipRow}>
              {surfLevels.map(sl => (
                <TouchableOpacity
                  key={sl.id}
                  style={[styles.chip, selectedLevel === sl.id && styles.chipActive]}
                  onPress={() => setSelectedLevel(sl.id)}
                >
                  <Text style={[styles.chipText, selectedLevel === sl.id && styles.chipTextActive]}>
                    {sl.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Search Button */}
        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => setShowResults(true)}
        >
          <Ionicons name="search" size={18} color={colors.white} />
          <Text style={styles.searchButtonText}>
            Search ({filteredListings.length} result{filteredListings.length !== 1 ? 's' : ''})
          </Text>
        </TouchableOpacity>

        {/* Destinations or Results */}
        {!showResults ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Popular surf destinations</Text>
            {filteredDestinations.map(dest => (
              <TouchableOpacity
                key={dest.id}
                style={styles.destRow}
                onPress={() => {
                  setQuery(dest.name);
                  setShowResults(true);
                }}
              >
                <Image source={{ uri: dest.image }} style={styles.destImage} />
                <View style={styles.destInfo}>
                  <Text style={styles.destName}>{dest.name}, {dest.country}</Text>
                  <Text style={styles.destMeta}>
                    {dest.listingCount} homes · from €{dest.avgNightlyRate}/night
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsTitle}>
              {filteredListings.length} home{filteredListings.length !== 1 ? 's' : ''} found
            </Text>
            {filteredListings.map(listing => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onPress={() => navigation.navigate('ListingDetail', { listingId: listing.id })}
                onFavorite={() => toggleFavorite(listing.id)}
              />
            ))}
            {filteredListings.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>🏄</Text>
                <Text style={styles.emptyTitle}>No sits found</Text>
                <Text style={styles.emptyText}>
                  Try adjusting your filters or search for a different destination.
                </Text>
              </View>
            )}
          </View>
        )}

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    padding: 0,
  },
  filterSection: {
    padding: spacing.lg,
  },
  filterLabel: {
    ...typography.captionBold,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.borderDark,
    backgroundColor: colors.white,
    gap: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  chipIcon: {
    fontSize: 16,
  },
  chipText: {
    ...typography.caption,
    color: colors.text,
  },
  chipTextActive: {
    color: colors.white,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
    gap: spacing.sm,
  },
  searchButtonText: {
    ...typography.bodyBold,
    color: colors.white,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  destRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  destImage: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.sm,
  },
  destInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  destName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  destMeta: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  resultsSection: {
    padding: spacing.lg,
  },
  resultsTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl * 2,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
