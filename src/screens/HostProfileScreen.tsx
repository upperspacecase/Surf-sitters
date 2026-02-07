import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { allUsers, listings, reviews } from '../data/mockData';
import ListingCard from '../components/ListingCard';
import { useApp } from '../context/AppContext';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function HostProfileScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'HostProfile'>>();
  const { toggleFavorite } = useApp();

  const hostUser = allUsers.find(u => u.id === route.params.userId);
  if (!hostUser) return null;

  const hostListings = listings.filter(l => l.hostId === hostUser.id);
  const hostReviews = reviews.filter(r => r.targetId === hostUser.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Profile Header */}
        <View style={styles.profileCard}>
          <Image source={{ uri: hostUser.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{hostUser.name}</Text>
          <Text style={styles.location}>{hostUser.location}</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{hostUser.reviewCount}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{hostUser.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{hostListings.length}</Text>
              <Text style={styles.statLabel}>Listings</Text>
            </View>
          </View>
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Verified info</Text>
          {hostUser.badges.map(badge => (
            <View key={badge.id} style={styles.badgeRow}>
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={styles.badgeName}>{badge.name}</Text>
            </View>
          ))}
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About {hostUser.name.split(' ')[0]}</Text>
          <Text style={styles.bio}>{hostUser.bio}</Text>
          <View style={styles.detailRow}>
            <Ionicons name="language-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.detailText}>Speaks {hostUser.languages.join(', ')}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.detailText}>Responds {hostUser.responseTime}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.detailText}>
              Member since {new Date(hostUser.memberSince).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </Text>
          </View>
          {hostUser.instagramHandle && (
            <View style={styles.detailRow}>
              <Ionicons name="logo-instagram" size={16} color={colors.textSecondary} />
              <Text style={styles.detailText}>{hostUser.instagramHandle}</Text>
            </View>
          )}
        </View>

        {/* Listings */}
        {hostListings.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{hostUser.name.split(' ')[0]}'s listings</Text>
            {hostListings.map(listing => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onPress={() => navigation.navigate('ListingDetail', { listingId: listing.id })}
                onFavorite={() => toggleFavorite(listing.id)}
              />
            ))}
          </View>
        )}

        {/* Reviews */}
        {hostReviews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            {hostReviews.map(review => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Image source={{ uri: review.author.avatar }} style={styles.reviewAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.reviewAuthor}>{review.author.name}</Text>
                    <Text style={styles.reviewDate}>
                      {new Date(review.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                    </Text>
                  </View>
                  <View style={styles.reviewStars}>
                    {[1, 2, 3, 4, 5].map(s => (
                      <Ionicons
                        key={s}
                        name={s <= review.rating ? 'star' : 'star-outline'}
                        size={12}
                        color={colors.star}
                      />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}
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
  backButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: spacing.md,
  },
  name: {
    ...typography.h2,
    color: colors.text,
  },
  location: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: spacing.xl,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    ...typography.h2,
    color: colors.text,
  },
  statLabel: {
    ...typography.small,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  section: {
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  badgeIcon: {
    fontSize: 20,
  },
  badgeName: {
    ...typography.body,
    color: colors.text,
  },
  bio: {
    ...typography.body,
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  detailText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  reviewCard: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reviewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: spacing.sm,
  },
  reviewAuthor: {
    ...typography.captionBold,
    color: colors.text,
  },
  reviewDate: {
    ...typography.small,
    color: colors.textSecondary,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 1,
  },
  reviewText: {
    ...typography.caption,
    color: colors.text,
    lineHeight: 20,
  },
});
