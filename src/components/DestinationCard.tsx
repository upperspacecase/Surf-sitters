import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Destination } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

interface DestinationCardProps {
  destination: Destination;
  onPress: () => void;
  size?: 'small' | 'large';
}

export default function DestinationCard({ destination, onPress, size = 'small' }: DestinationCardProps) {
  const isLarge = size === 'large';

  return (
    <TouchableOpacity
      style={[styles.container, isLarge && styles.containerLarge]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: destination.image }}
        style={[styles.image, isLarge && styles.imageLarge]}
      />
      <View style={styles.overlay} />
      <View style={styles.info}>
        <Text style={[styles.name, isLarge && styles.nameLarge]}>{destination.name}</Text>
        <Text style={styles.country}>{destination.country}</Text>
        {isLarge && (
          <Text style={styles.details}>
            {destination.listingCount} homes · from €{destination.avgNightlyRate}/night
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 160,
    height: 200,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginRight: spacing.md,
    position: 'relative',
  },
  containerLarge: {
    width: 280,
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageLarge: {},
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  info: {
    position: 'absolute',
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
  },
  name: {
    ...typography.h3,
    color: colors.white,
  },
  nameLarge: {
    ...typography.h2,
  },
  country: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.9)',
  },
  details: {
    ...typography.small,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
});
