import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Booking } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

interface TripCardProps {
  booking: Booking;
  onPress: () => void;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
}

function daysUntil(dateStr: string): number {
  const now = new Date();
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function getStatusColor(status: Booking['status']): string {
  switch (status) {
    case 'confirmed': return colors.success;
    case 'pending': return colors.warning;
    case 'active': return colors.primary;
    case 'completed': return colors.textSecondary;
    case 'cancelled': return colors.error;
  }
}

function getStatusLabel(status: Booking['status']): string {
  switch (status) {
    case 'confirmed': return 'Confirmed';
    case 'pending': return 'Pending';
    case 'active': return 'In progress';
    case 'completed': return 'Completed';
    case 'cancelled': return 'Cancelled';
  }
}

export default function TripCard({ booking, onPress }: TripCardProps) {
  const days = daysUntil(booking.startDate);
  const isUpcoming = days > 0 && (booking.status === 'confirmed' || booking.status === 'pending');

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <Image
        source={{ uri: booking.listing.photos[0] }}
        style={styles.image}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.location}>
              {booking.listing.location.city}, {booking.listing.location.country}
            </Text>
            <Text style={styles.dates}>
              {formatDate(booking.startDate)} – {formatDate(booking.endDate)}
            </Text>
          </View>
          {isUpcoming && days <= 30 && (
            <View style={styles.countdown}>
              <Text style={styles.countdownLabel}>STARTS IN</Text>
              <Text style={styles.countdownNumber}>{days}</Text>
              <Text style={styles.countdownLabel}>DAYS</Text>
            </View>
          )}
        </View>
        <View style={styles.footer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) + '20' }]}>
            <View style={[styles.statusDot, { backgroundColor: getStatusColor(booking.status) }]} />
            <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
              {getStatusLabel(booking.status)}
            </Text>
          </View>
          <Text style={styles.petInfo}>
            {booking.pets.map(p => p.type === 'dog' ? '🐕' : '🐈').join(' ')} {booking.pets.length} pet{booking.pets.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <View style={styles.hostRow}>
          <Image source={{ uri: booking.host.avatar }} style={styles.hostAvatar} />
          <Text style={styles.hostName}>Hosted by {booking.host.name}</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  location: {
    ...typography.h3,
    color: colors.text,
  },
  dates: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: 2,
  },
  countdown: {
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: borderRadius.sm,
    padding: spacing.sm,
    minWidth: 60,
  },
  countdownLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: colors.primaryDark,
    letterSpacing: 0.5,
  },
  countdownNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    ...typography.captionBold,
  },
  petInfo: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  hostAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: spacing.sm,
  },
  hostName: {
    ...typography.caption,
    color: colors.textSecondary,
    flex: 1,
  },
});
