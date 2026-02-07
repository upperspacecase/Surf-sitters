import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { RootStackParamList, Booking } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

export default function BookingRequestScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'BookingRequest'>>();
  const { listings, user, addBooking } = useApp();
  const [message, setMessage] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const listing = listings.find(l => l.id === route.params.listingId);
  if (!listing) return null;

  const currencySymbol = listing.currency === 'EUR' ? '€' : listing.currency === 'USD' ? '$' : 'A$';

  const handleSubmit = () => {
    if (!message.trim()) {
      Alert.alert('Message required', 'Please write a personal message to the host about why you\'d be a great sitter.');
      return;
    }

    const start = startDate || listing.availableDates[0]?.start || '2026-03-01';
    const end = endDate || listing.availableDates[0]?.end || '2026-03-15';
    const nights = Math.ceil(
      (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24)
    );

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      listingId: listing.id,
      listing,
      sitterId: user.id,
      sitter: user,
      hostId: listing.hostId,
      host: listing.host,
      startDate: start,
      endDate: end,
      nightlyRate: listing.nightlyRate,
      totalNights: nights,
      totalCost: nights * listing.nightlyRate,
      status: 'pending',
      message: message.trim(),
      createdAt: new Date().toISOString(),
      pets: listing.pets,
    };

    addBooking(newBooking);
    Alert.alert(
      'Request sent!',
      `Your sit request has been sent to ${listing.host.name}. They usually respond ${listing.host.responseTime}.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request to sit</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Listing Summary */}
        <View style={styles.listingSummary}>
          <Image source={{ uri: listing.photos[0] }} style={styles.listingImage} />
          <View style={styles.listingInfo}>
            <Text style={styles.listingTitle} numberOfLines={2}>{listing.title}</Text>
            <Text style={styles.listingLocation}>
              {listing.location.city}, {listing.location.country}
            </Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={12} color={colors.text} />
              <Text style={styles.ratingText}>{listing.rating.toFixed(1)} ({listing.reviewCount})</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Pets */}
        <Text style={styles.sectionTitle}>Pets you'll care for</Text>
        {listing.pets.map(pet => (
          <View key={pet.id} style={styles.petRow}>
            <Image source={{ uri: pet.photo }} style={styles.petPhoto} />
            <View>
              <Text style={styles.petName}>{pet.name}</Text>
              <Text style={styles.petType}>{pet.breed || pet.type} · {pet.age}yr</Text>
            </View>
          </View>
        ))}

        <View style={styles.divider} />

        {/* Dates */}
        <Text style={styles.sectionTitle}>Dates</Text>
        <Text style={styles.availabilityNote}>
          Available: {listing.availableDates.map(d =>
            `${new Date(d.start).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })} – ${new Date(d.end).toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}`
          ).join(', ')}
        </Text>
        <View style={styles.dateInputRow}>
          <View style={styles.dateInput}>
            <Text style={styles.dateLabel}>Check in</Text>
            <TextInput
              style={styles.dateField}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textLight}
              value={startDate}
              onChangeText={setStartDate}
            />
          </View>
          <View style={styles.dateInput}>
            <Text style={styles.dateLabel}>Check out</Text>
            <TextInput
              style={styles.dateField}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.textLight}
              value={endDate}
              onChangeText={setEndDate}
            />
          </View>
        </View>

        <View style={styles.divider} />

        {/* Price Breakdown */}
        <Text style={styles.sectionTitle}>Price details</Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>{currencySymbol}{listing.nightlyRate} × {listing.minStay}+ nights</Text>
          <Text style={styles.priceValue}>
            {currencySymbol}{listing.nightlyRate * listing.minStay}+
          </Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>SurfSit service fee</Text>
          <Text style={[styles.priceValue, { color: colors.success }]}>Free</Text>
        </View>
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Paid directly to host</Text>
          <Text style={styles.totalValue}>
            {currencySymbol}{listing.nightlyRate * listing.minStay}+
          </Text>
        </View>
        <Text style={styles.paymentNote}>
          Payment is made directly to the host via cash or bank transfer. SurfSit takes zero commission.
        </Text>

        <View style={styles.divider} />

        {/* Message to Host */}
        <Text style={styles.sectionTitle}>Message to {listing.host.name}</Text>
        <Text style={styles.messageHint}>
          Tell the host about yourself, your experience with pets, and why you'd love to stay at their place.
        </Text>
        <TextInput
          style={styles.messageInput}
          placeholder={`Hi ${listing.host.name}! I'd love to take care of ${listing.pets.map(p => p.name).join(' and ')} while you're away...`}
          placeholderTextColor={colors.textLight}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Submit Button */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Send request</Text>
        </TouchableOpacity>
      </SafeAreaView>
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
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  content: {
    padding: spacing.lg,
  },
  listingSummary: {
    flexDirection: 'row',
  },
  listingImage: {
    width: 100,
    height: 80,
    borderRadius: borderRadius.sm,
  },
  listingInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  listingTitle: {
    ...typography.bodyBold,
    color: colors.text,
  },
  listingLocation: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 4,
  },
  ratingText: {
    ...typography.caption,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  petRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  petPhoto: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  petName: {
    ...typography.bodyBold,
    color: colors.text,
  },
  petType: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  availabilityNote: {
    ...typography.caption,
    color: colors.primary,
    marginBottom: spacing.md,
  },
  dateInputRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  dateInput: {
    flex: 1,
  },
  dateLabel: {
    ...typography.captionBold,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  dateField: {
    ...typography.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.borderDark,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  priceLabel: {
    ...typography.body,
    color: colors.text,
  },
  priceValue: {
    ...typography.body,
    color: colors.text,
  },
  totalRow: {
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: {
    ...typography.bodyBold,
    color: colors.text,
  },
  totalValue: {
    ...typography.bodyBold,
    color: colors.text,
  },
  paymentNote: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  messageHint: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  messageInput: {
    ...typography.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.borderDark,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
    minHeight: 120,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.lg,
  },
  submitButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
  },
  submitButtonText: {
    ...typography.bodyBold,
    color: colors.white,
    fontSize: 16,
  },
});
