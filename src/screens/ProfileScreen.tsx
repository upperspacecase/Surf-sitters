import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { reviews } from '../data/mockData';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const menuItems = [
  { icon: 'person-outline' as const, label: 'Personal info', screen: 'Settings' as const },
  { icon: 'shield-checkmark-outline' as const, label: 'Verification', screen: 'Settings' as const },
  { icon: 'card-outline' as const, label: 'Subscription', screen: 'Subscription' as const },
  { icon: 'star-outline' as const, label: 'Reviews', screen: 'Settings' as const },
  { icon: 'home-outline' as const, label: 'Host your home', screen: 'CreateListing' as const },
  { icon: 'settings-outline' as const, label: 'Settings', screen: 'Settings' as const },
  { icon: 'help-circle-outline' as const, label: 'Help Centre', screen: 'Settings' as const },
];

export default function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { user } = useApp();

  const userReviews = reviews.filter(r => r.targetId === user.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.memberSince}>
                Member since {new Date(user.memberSince).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.reviewCount}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.responseRate}%</Text>
              <Text style={styles.statLabel}>Response</Text>
            </View>
          </View>
        </View>

        {/* Verification Badges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Verified info</Text>
          <View style={styles.badgeGrid}>
            {user.badges.map(badge => (
              <View key={badge.id} style={styles.badge}>
                <Text style={styles.badgeIcon}>{badge.icon}</Text>
                <View style={styles.badgeInfo}>
                  <Text style={styles.badgeName}>{badge.name}</Text>
                  <Text style={styles.badgeDesc}>{badge.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Subscription Status */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.subscriptionCard}
            onPress={() => navigation.navigate('Subscription')}
          >
            <View style={styles.subscriptionHeader}>
              <View style={styles.subscriptionBadge}>
                <Text style={styles.subscriptionBadgeText}>ACTIVE</Text>
              </View>
              <Text style={styles.subscriptionTitle}>SurfSit Membership</Text>
            </View>
            <Text style={styles.subscriptionDetails}>
              €99/year · Renews {user.subscriptionExpiry
                ? new Date(user.subscriptionExpiry).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
                : 'N/A'}
            </Text>
            <Text style={styles.subscriptionPerks}>
              Unlimited messaging · All listings · Priority support
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} style={styles.subscriptionArrow} />
          </TouchableOpacity>
        </View>

        {/* Bio */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bio}>{user.bio}</Text>
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.detailText}>{user.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="language-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.detailText}>Speaks {user.languages.join(', ')}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.detailText}>Responds {user.responseTime}</Text>
          </View>
          {user.instagramHandle && (
            <View style={styles.detailRow}>
              <Ionicons name="logo-instagram" size={18} color={colors.textSecondary} />
              <Text style={styles.detailText}>{user.instagramHandle}</Text>
            </View>
          )}
        </View>

        {/* Recent Reviews */}
        {userReviews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Recent reviews ({userReviews.length})
            </Text>
            {userReviews.map(review => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Image source={{ uri: review.author.avatar }} style={styles.reviewAvatar} />
                  <View>
                    <Text style={styles.reviewAuthor}>{review.author.name}</Text>
                    <Text style={styles.reviewDate}>
                      {new Date(review.date).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                    </Text>
                  </View>
                  <View style={styles.reviewRating}>
                    <Ionicons name="star" size={12} color={colors.star} />
                    <Text style={styles.reviewRatingText}>{review.rating.toFixed(1)}</Text>
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.text}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Menu Items */}
        <View style={styles.section}>
          {menuItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.screen as any)}
            >
              <Ionicons name={item.icon} size={22} color={colors.text} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Log Out */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SurfSit v1.0.0</Text>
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
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
  },
  profileCard: {
    margin: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    ...typography.h2,
    color: colors.text,
  },
  memberSince: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h2,
    color: colors.text,
  },
  statLabel: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  badgeGrid: {
    gap: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
  },
  badgeIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  badgeInfo: {
    flex: 1,
  },
  badgeName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  badgeDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 1,
  },
  subscriptionCard: {
    padding: spacing.lg,
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    position: 'relative',
  },
  subscriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  subscriptionBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  subscriptionBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: 0.5,
  },
  subscriptionTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  subscriptionDetails: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 4,
  },
  subscriptionPerks: {
    ...typography.small,
    color: colors.primary,
    marginTop: 4,
  },
  subscriptionArrow: {
    position: 'absolute',
    right: spacing.lg,
    top: spacing.lg,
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
    ...typography.body,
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
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: 'auto',
  },
  reviewRatingText: {
    ...typography.captionBold,
    color: colors.text,
  },
  reviewText: {
    ...typography.caption,
    color: colors.text,
    lineHeight: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  menuLabel: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  logoutText: {
    ...typography.bodyBold,
    color: colors.secondary,
    textDecorationLine: 'underline',
  },
  version: {
    ...typography.small,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
});
