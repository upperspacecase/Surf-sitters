import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

const steps = ['Location', 'Home details', 'Pets', 'Photos', 'Pricing', 'Review'];

export default function CreateListingScreen() {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    city: '',
    country: '',
    title: '',
    description: '',
    bedrooms: '1',
    beds: '1',
    bathrooms: '1',
    amenities: [] as string[],
    petName: '',
    petType: 'dog',
    petBreed: '',
    petAge: '',
    petDescription: '',
    nightlyRate: '',
    minStay: '7',
    maxStay: '30',
    houseRules: '',
    nearestSurfSpot: '',
    distanceToBeach: '',
  });

  const updateField = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      Alert.alert(
        'Listing created!',
        'Your listing is now live. Sitters can find and request your home.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
    else navigation.goBack();
  };

  const amenityOptions = [
    'WiFi', 'Kitchen', 'Pool', 'AC', 'Washing machine', 'Garden',
    'Board storage', 'Outdoor shower', 'BBQ', 'Bikes', 'Ocean view',
    'Rooftop terrace', 'Hammocks', 'Yoga deck',
  ];

  const toggleAmenity = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Location
        return (
          <View>
            <Text style={styles.stepTitle}>Where's your home?</Text>
            <Text style={styles.stepSubtitle}>
              Help surfers find your place by adding your location.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>City / Town</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Ericeira"
                placeholderTextColor={colors.textLight}
                value={formData.city}
                onChangeText={v => updateField('city', v)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Country</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Portugal"
                placeholderTextColor={colors.textLight}
                value={formData.country}
                onChangeText={v => updateField('country', v)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nearest surf spot</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Ribeira d'Ilhas"
                placeholderTextColor={colors.textLight}
                value={formData.nearestSurfSpot}
                onChangeText={v => updateField('nearestSurfSpot', v)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Distance to beach</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 5 min walk"
                placeholderTextColor={colors.textLight}
                value={formData.distanceToBeach}
                onChangeText={v => updateField('distanceToBeach', v)}
              />
            </View>
          </View>
        );

      case 1: // Home details
        return (
          <View>
            <Text style={styles.stepTitle}>Tell us about your home</Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Sunny surf cottage with two golden retrievers"
                placeholderTextColor={colors.textLight}
                value={formData.title}
                onChangeText={v => updateField('title', v)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe your home, neighbourhood, and what makes it special..."
                placeholderTextColor={colors.textLight}
                value={formData.description}
                onChangeText={v => updateField('description', v)}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>
            <View style={styles.counterRow}>
              <CounterField label="Bedrooms" value={formData.bedrooms} onChange={v => updateField('bedrooms', v)} />
              <CounterField label="Beds" value={formData.beds} onChange={v => updateField('beds', v)} />
              <CounterField label="Bathrooms" value={formData.bathrooms} onChange={v => updateField('bathrooms', v)} />
            </View>
            <Text style={[styles.label, { marginTop: spacing.lg }]}>Amenities</Text>
            <View style={styles.amenityGrid}>
              {amenityOptions.map(amenity => (
                <TouchableOpacity
                  key={amenity}
                  style={[
                    styles.amenityChip,
                    formData.amenities.includes(amenity) && styles.amenityChipActive,
                  ]}
                  onPress={() => toggleAmenity(amenity)}
                >
                  <Text
                    style={[
                      styles.amenityChipText,
                      formData.amenities.includes(amenity) && styles.amenityChipTextActive,
                    ]}
                  >
                    {amenity}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 2: // Pets
        return (
          <View>
            <Text style={styles.stepTitle}>Tell us about your pets</Text>
            <Text style={styles.stepSubtitle}>
              Help sitters understand who they'll be caring for.
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Pet name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Luna"
                placeholderTextColor={colors.textLight}
                value={formData.petName}
                onChangeText={v => updateField('petName', v)}
              />
            </View>
            <Text style={styles.label}>Pet type</Text>
            <View style={styles.petTypeRow}>
              {['dog', 'cat', 'bird', 'other'].map(type => (
                <TouchableOpacity
                  key={type}
                  style={[styles.petTypeChip, formData.petType === type && styles.petTypeChipActive]}
                  onPress={() => updateField('petType', type)}
                >
                  <Text style={styles.petTypeIcon}>
                    {type === 'dog' ? '🐕' : type === 'cat' ? '🐈' : type === 'bird' ? '🐦' : '🐾'}
                  </Text>
                  <Text style={[styles.petTypeText, formData.petType === type && styles.petTypeTextActive]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Breed (optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Golden Retriever"
                placeholderTextColor={colors.textLight}
                value={formData.petBreed}
                onChangeText={v => updateField('petBreed', v)}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Age (years)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 3"
                placeholderTextColor={colors.textLight}
                value={formData.petAge}
                onChangeText={v => updateField('petAge', v)}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Tell sitters about your pet's personality, needs, and routine..."
                placeholderTextColor={colors.textLight}
                value={formData.petDescription}
                onChangeText={v => updateField('petDescription', v)}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
            <TouchableOpacity style={styles.addAnotherButton}>
              <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
              <Text style={styles.addAnotherText}>Add another pet</Text>
            </TouchableOpacity>
          </View>
        );

      case 3: // Photos
        return (
          <View>
            <Text style={styles.stepTitle}>Add photos</Text>
            <Text style={styles.stepSubtitle}>
              Show off your home, garden, and neighbourhood. Great photos get more bookings!
            </Text>
            <TouchableOpacity style={styles.photoUploadBox}>
              <Ionicons name="camera-outline" size={48} color={colors.textSecondary} />
              <Text style={styles.photoUploadText}>Tap to add photos</Text>
              <Text style={styles.photoUploadHint}>Add at least 4 photos</Text>
            </TouchableOpacity>
            <View style={styles.photoTips}>
              <Text style={styles.tipTitle}>Photo tips:</Text>
              <Text style={styles.tipText}>• Show each room clearly with good lighting</Text>
              <Text style={styles.tipText}>• Include photos of your pets</Text>
              <Text style={styles.tipText}>• Show the view or outdoor space</Text>
              <Text style={styles.tipText}>• Include the nearby surf spot if possible</Text>
            </View>
          </View>
        );

      case 4: // Pricing
        return (
          <View>
            <Text style={styles.stepTitle}>Set your price</Text>
            <Text style={styles.stepSubtitle}>
              Remember, SurfSit sitters are paying for pet care + accommodation. Keep rates affordable (70-80% below Airbnb).
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nightly rate (EUR)</Text>
              <View style={styles.priceInputRow}>
                <Text style={styles.currencySymbol}>€</Text>
                <TextInput
                  style={[styles.input, styles.priceInput]}
                  placeholder="25"
                  placeholderTextColor={colors.textLight}
                  value={formData.nightlyRate}
                  onChangeText={v => updateField('nightlyRate', v)}
                  keyboardType="numeric"
                />
                <Text style={styles.perNight}>/ night</Text>
              </View>
            </View>
            <View style={styles.priceComparison}>
              <Text style={styles.comparisonTitle}>How does this compare?</Text>
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonLabel}>Your price</Text>
                <Text style={styles.comparisonValue}>€{formData.nightlyRate || '25'}/night</Text>
              </View>
              <View style={styles.comparisonRow}>
                <Text style={styles.comparisonLabel}>Avg Airbnb in area</Text>
                <Text style={[styles.comparisonValue, { textDecorationLine: 'line-through', color: colors.textSecondary }]}>€100/night</Text>
              </View>
              <View style={styles.comparisonRow}>
                <Text style={[styles.comparisonLabel, { color: colors.success }]}>Sitter saves</Text>
                <Text style={[styles.comparisonValue, { color: colors.success }]}>75%</Text>
              </View>
            </View>
            <View style={styles.counterRow}>
              <CounterField label="Min stay (nights)" value={formData.minStay} onChange={v => updateField('minStay', v)} />
              <CounterField label="Max stay (nights)" value={formData.maxStay} onChange={v => updateField('maxStay', v)} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>House rules</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="List your house rules, one per line..."
                placeholderTextColor={colors.textLight}
                value={formData.houseRules}
                onChangeText={v => updateField('houseRules', v)}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>
        );

      case 5: // Review
        return (
          <View>
            <Text style={styles.stepTitle}>Review your listing</Text>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Location</Text>
              <Text style={styles.reviewValue}>{formData.city || 'Not set'}, {formData.country || 'Not set'}</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Title</Text>
              <Text style={styles.reviewValue}>{formData.title || 'Not set'}</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Space</Text>
              <Text style={styles.reviewValue}>{formData.bedrooms} bedroom · {formData.beds} bed · {formData.bathrooms} bath</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Pet</Text>
              <Text style={styles.reviewValue}>{formData.petName || 'Not set'} ({formData.petType})</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Price</Text>
              <Text style={styles.reviewValue}>€{formData.nightlyRate || '0'}/night</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Stay length</Text>
              <Text style={styles.reviewValue}>{formData.minStay} – {formData.maxStay} nights</Text>
            </View>
            <View style={styles.reviewItem}>
              <Text style={styles.reviewLabel}>Surf spot</Text>
              <Text style={styles.reviewValue}>{formData.nearestSurfSpot || 'Not set'} ({formData.distanceToBeach || '?'})</Text>
            </View>
            <View style={styles.freeNotice}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.freeNoticeText}>
                Hosting on SurfSit is completely free. No listing fees, no commission.
              </Text>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={prevStep}>
          <Ionicons name={currentStep === 0 ? 'close' : 'arrow-back'} size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Step {currentStep + 1} of {steps.length}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((currentStep + 1) / steps.length) * 100}%` }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {renderStep()}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Button */}
      <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
        <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
          <Text style={styles.nextButtonText}>
            {currentStep === steps.length - 1 ? 'Publish listing' : 'Next'}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaView>
  );
}

function CounterField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const num = parseInt(value) || 0;
  return (
    <View style={counterStyles.container}>
      <Text style={counterStyles.label}>{label}</Text>
      <View style={counterStyles.row}>
        <TouchableOpacity
          style={counterStyles.button}
          onPress={() => onChange(Math.max(0, num - 1).toString())}
        >
          <Ionicons name="remove" size={18} color={colors.text} />
        </TouchableOpacity>
        <Text style={counterStyles.value}>{value}</Text>
        <TouchableOpacity
          style={counterStyles.button}
          onPress={() => onChange((num + 1).toString())}
        >
          <Ionicons name="add" size={18} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const counterStyles = StyleSheet.create({
  container: { flex: 1 },
  label: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  button: {
    width: 32, height: 32, borderRadius: 16,
    borderWidth: 1, borderColor: colors.borderDark,
    alignItems: 'center', justifyContent: 'center',
  },
  value: { ...typography.bodyBold, color: colors.text, minWidth: 20, textAlign: 'center' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
  },
  headerTitle: { ...typography.captionBold, color: colors.textSecondary },
  progressBar: {
    height: 3, backgroundColor: colors.border,
  },
  progressFill: {
    height: 3, backgroundColor: colors.text,
  },
  content: { padding: spacing.lg },
  stepTitle: { ...typography.h2, color: colors.text, marginBottom: spacing.sm },
  stepSubtitle: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.xl, lineHeight: 22 },
  inputGroup: { marginBottom: spacing.lg },
  label: { ...typography.captionBold, color: colors.text, marginBottom: spacing.sm },
  input: {
    ...typography.body, color: colors.text,
    borderWidth: 1, borderColor: colors.borderDark, borderRadius: borderRadius.sm,
    padding: spacing.md,
  },
  textArea: { minHeight: 100 },
  counterRow: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  amenityGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  amenityChip: {
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: borderRadius.full, borderWidth: 1, borderColor: colors.borderDark,
  },
  amenityChipActive: { backgroundColor: colors.text, borderColor: colors.text },
  amenityChipText: { ...typography.caption, color: colors.text },
  amenityChipTextActive: { color: colors.white },
  petTypeRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  petTypeChip: {
    flex: 1, alignItems: 'center', padding: spacing.md,
    borderRadius: borderRadius.sm, borderWidth: 1, borderColor: colors.borderDark,
  },
  petTypeChipActive: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  petTypeIcon: { fontSize: 24, marginBottom: spacing.xs },
  petTypeText: { ...typography.small, color: colors.textSecondary },
  petTypeTextActive: { color: colors.primary, fontWeight: '600' },
  addAnotherButton: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    padding: spacing.md, marginTop: spacing.md,
  },
  addAnotherText: { ...typography.bodyBold, color: colors.primary },
  photoUploadBox: {
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.border, borderStyle: 'dashed',
    borderRadius: borderRadius.md, padding: spacing.xxxl, marginBottom: spacing.lg,
  },
  photoUploadText: { ...typography.bodyBold, color: colors.textSecondary, marginTop: spacing.sm },
  photoUploadHint: { ...typography.small, color: colors.textLight, marginTop: spacing.xs },
  photoTips: { backgroundColor: colors.surface, padding: spacing.lg, borderRadius: borderRadius.sm },
  tipTitle: { ...typography.captionBold, color: colors.text, marginBottom: spacing.sm },
  tipText: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.xs },
  priceInputRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  currencySymbol: { ...typography.h2, color: colors.text },
  priceInput: { flex: 1, fontSize: 24, fontWeight: '700' },
  perNight: { ...typography.body, color: colors.textSecondary },
  priceComparison: {
    backgroundColor: colors.surface, padding: spacing.lg, borderRadius: borderRadius.sm,
    marginBottom: spacing.xl,
  },
  comparisonTitle: { ...typography.captionBold, color: colors.text, marginBottom: spacing.md },
  comparisonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  comparisonLabel: { ...typography.body, color: colors.text },
  comparisonValue: { ...typography.bodyBold, color: colors.text },
  reviewItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  reviewLabel: { ...typography.body, color: colors.textSecondary },
  reviewValue: { ...typography.bodyBold, color: colors.text, flex: 1, textAlign: 'right' },
  freeNotice: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: '#E8F5E9', padding: spacing.lg, borderRadius: borderRadius.sm, marginTop: spacing.xl,
  },
  freeNoticeText: { ...typography.caption, color: colors.success, flex: 1 },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border,
    padding: spacing.lg,
  },
  nextButton: {
    backgroundColor: colors.text, paddingVertical: spacing.md,
    borderRadius: borderRadius.sm, alignItems: 'center',
  },
  nextButtonText: { ...typography.bodyBold, color: colors.white, fontSize: 16 },
});
