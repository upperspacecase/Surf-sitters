import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { colors, spacing, typography } from '../utils/theme';

interface Category {
  id: string;
  label: string;
  icon: string;
  isNew?: boolean;
}

const categories: Category[] = [
  { id: 'homes', label: 'Homes', icon: '🏠' },
  { id: 'dogs', label: 'Dogs', icon: '🐕' },
  { id: 'cats', label: 'Cats', icon: '🐈' },
  { id: 'beachfront', label: 'Beachfront', icon: '🏖️' },
  { id: 'tropical', label: 'Tropical', icon: '🌴' },
  { id: 'budget', label: 'Budget', icon: '💰' },
  { id: 'longstay', label: 'Long stays', icon: '📅' },
  { id: 'multipet', label: 'Multi-pet', icon: '🐾' },
  { id: 'remote', label: 'Remote work', icon: '💻', isNew: true },
];

interface CategoryTabsProps {
  onCategoryChange?: (category: string) => void;
}

export default function CategoryTabs({ onCategoryChange }: CategoryTabsProps) {
  const [active, setActive] = useState('homes');

  const handlePress = (id: string) => {
    setActive(id);
    onCategoryChange?.(id);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.tab, active === cat.id && styles.tabActive]}
            onPress={() => handlePress(cat.id)}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text
              style={[
                styles.label,
                active === cat.id && styles.labelActive,
              ]}
            >
              {cat.label}
            </Text>
            {cat.isNew && (
              <View style={styles.newDot}>
                <Text style={styles.newText}>NEW</Text>
              </View>
            )}
            {active === cat.id && <View style={styles.activeBar} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.white,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xxl,
  },
  tab: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    position: 'relative',
  },
  tabActive: {},
  icon: {
    fontSize: 24,
    marginBottom: 2,
  },
  label: {
    ...typography.small,
    color: colors.textSecondary,
  },
  labelActive: {
    color: colors.text,
    fontWeight: '600',
  },
  activeBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.text,
    borderRadius: 1,
  },
  newDot: {
    position: 'absolute',
    top: 0,
    right: -18,
    backgroundColor: colors.secondary,
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  newText: {
    fontSize: 7,
    fontWeight: '700',
    color: colors.white,
  },
});
