import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

const features = [
  { icon: 'chatbubbles-outline' as const, title: 'Unlimited messaging', desc: 'Contact any host directly' },
  { icon: 'search-outline' as const, title: 'Full listing access', desc: 'Browse all homes worldwide' },
  { icon: 'shield-checkmark-outline' as const, title: 'Verified profiles', desc: 'ID-verified hosts and sitters' },
  { icon: 'star-outline' as const, title: 'Priority support', desc: '24/7 member support' },
  { icon: 'map-outline' as const, title: 'Destination guides', desc: 'Insider surf & travel info' },
  { icon: 'pricetag-outline' as const, title: 'Zero commission', desc: 'We never take a cut of stays' },
];

const comparison = [
  { feature: '2-week stay', surfSit: '€350', airbnb: '€1,400', savings: '€1,050' },
  { feature: '1-month stay', surfSit: '€750', airbnb: '€3,000', savings: '€2,250' },
  { feature: 'Annual cost', surfSit: '€99/yr', airbnb: 'Fees per trip', savings: '-' },
];

export default function SubscriptionScreen() {
  const navigation = useNavigation();
  const { user } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Membership</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Current Status */}
        {user.subscriptionActive && (
          <View style={styles.statusCard}>
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.statusText}>Active membership</Text>
            </View>
            <Text style={styles.statusExpiry}>
              Renews {user.subscriptionExpiry
                ? new Date(user.subscriptionExpiry).toLocaleDateString('en-GB', {
                    month: 'long', day: 'numeric', year: 'numeric',
                  })
                : 'N/A'}
            </Text>
          </View>
        )}

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>SurfSit Membership</Text>
          <Text style={styles.heroSubtitle}>
            Surf the world's best waves while caring for amazing pets
          </Text>
          <View style={styles.priceBox}>
            <Text style={styles.priceAmount}>€99</Text>
            <Text style={styles.pricePeriod}>/ year</Text>
          </View>
          <Text style={styles.priceNote}>That's just €8.25/month</Text>
        </View>

        {/* Features */}
        <Text style={styles.sectionTitle}>What's included</Text>
        {features.map((f, i) => (
          <View key={i} style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Ionicons name={f.icon} size={22} color={colors.primary} />
            </View>
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureDesc}>{f.desc}</Text>
            </View>
          </View>
        ))}

        {/* Cost Comparison */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xxl }]}>
          How much you'll save
        </Text>
        <View style={styles.comparisonTable}>
          <View style={styles.comparisonHeader}>
            <Text style={[styles.comparisonCell, { flex: 1.5 }]}></Text>
            <Text style={[styles.comparisonCell, styles.comparisonHeaderText]}>SurfSit</Text>
            <Text style={[styles.comparisonCell, styles.comparisonHeaderText]}>Airbnb</Text>
          </View>
          {comparison.map((row, i) => (
            <View key={i} style={styles.comparisonRow}>
              <Text style={[styles.comparisonCell, { flex: 1.5 }, styles.comparisonLabel]}>
                {row.feature}
              </Text>
              <Text style={[styles.comparisonCell, styles.comparisonSurfSit]}>
                {row.surfSit}
              </Text>
              <Text style={[styles.comparisonCell, styles.comparisonAirbnb]}>
                {row.airbnb}
              </Text>
            </View>
          ))}
        </View>

        {/* Testimonial */}
        <View style={styles.testimonial}>
          <Text style={styles.testimonialQuote}>
            "I've been surfing Ericeira for 3 months spending €25/night caring for two amazing
            dogs. On Airbnb it would have cost me €4,500+ instead of €750."
          </Text>
          <Text style={styles.testimonialAuthor}>— Sarah K., SurfSit member</Text>
        </View>

        {/* FAQ */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xxl }]}>FAQ</Text>
        <FAQItem
          q="Can I cancel anytime?"
          a="Yes, you can cancel your membership at any time. You'll retain access until your current period ends."
        />
        <FAQItem
          q="Do hosts pay anything?"
          a="No, hosting on SurfSit is completely free. Hosts set their own nightly rate and keep 100% of it."
        />
        <FAQItem
          q="How do payments work?"
          a="Your €99 annual subscription is processed via Stripe. Nightly rates are paid directly to hosts via cash or bank transfer — SurfSit takes zero commission."
        />
        <FAQItem
          q="Is there a free trial?"
          a="New members get a 7-day free trial to browse listings and message hosts."
        />

        {/* CTA */}
        {!user.subscriptionActive && (
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Start 7-day free trial</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <TouchableOpacity style={faqStyles.container} onPress={() => setOpen(!open)}>
      <View style={faqStyles.header}>
        <Text style={faqStyles.question}>{q}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
      </View>
      {open && <Text style={faqStyles.answer}>{a}</Text>}
    </TouchableOpacity>
  );
}

const faqStyles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: { ...typography.bodyBold, color: colors.text, flex: 1 },
  answer: { ...typography.body, color: colors.textSecondary, marginTop: spacing.sm, lineHeight: 22 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  headerTitle: { ...typography.bodyBold, color: colors.text },
  content: { padding: spacing.lg },
  statusCard: {
    backgroundColor: '#E8F5E9', padding: spacing.lg, borderRadius: borderRadius.md,
    marginBottom: spacing.xl,
  },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  statusText: { ...typography.bodyBold, color: colors.success },
  statusExpiry: { ...typography.caption, color: colors.textSecondary, marginTop: spacing.xs },
  hero: { alignItems: 'center', paddingVertical: spacing.xxl },
  heroTitle: { ...typography.h1, color: colors.text },
  heroSubtitle: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm, lineHeight: 22 },
  priceBox: { flexDirection: 'row', alignItems: 'flex-end', marginTop: spacing.xl },
  priceAmount: { fontSize: 48, fontWeight: '800', color: colors.primary },
  pricePeriod: { ...typography.h3, color: colors.textSecondary, marginBottom: 8 },
  priceNote: { ...typography.caption, color: colors.textSecondary, marginTop: spacing.xs },
  sectionTitle: { ...typography.h3, color: colors.text, marginBottom: spacing.md },
  featureRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg, gap: spacing.md,
  },
  featureIcon: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center',
  },
  featureInfo: { flex: 1 },
  featureTitle: { ...typography.bodyBold, color: colors.text },
  featureDesc: { ...typography.caption, color: colors.textSecondary, marginTop: 1 },
  comparisonTable: {
    backgroundColor: colors.surface, borderRadius: borderRadius.md, overflow: 'hidden',
  },
  comparisonHeader: {
    flexDirection: 'row', backgroundColor: colors.surfaceAlt, paddingVertical: spacing.sm,
  },
  comparisonHeaderText: { ...typography.captionBold, color: colors.textSecondary, textAlign: 'center' },
  comparisonRow: {
    flexDirection: 'row', paddingVertical: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  comparisonCell: { flex: 1, textAlign: 'center', paddingHorizontal: spacing.sm },
  comparisonLabel: { ...typography.caption, color: colors.text },
  comparisonSurfSit: { ...typography.captionBold, color: colors.primary, textAlign: 'center' },
  comparisonAirbnb: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
  testimonial: {
    backgroundColor: colors.primaryLight, padding: spacing.xl, borderRadius: borderRadius.md,
    marginTop: spacing.xl,
  },
  testimonialQuote: { ...typography.body, color: colors.text, fontStyle: 'italic', lineHeight: 22 },
  testimonialAuthor: { ...typography.captionBold, color: colors.primary, marginTop: spacing.md },
  ctaButton: {
    backgroundColor: colors.primary, paddingVertical: spacing.lg,
    borderRadius: borderRadius.sm, alignItems: 'center', marginTop: spacing.xxl,
  },
  ctaButtonText: { ...typography.bodyBold, color: colors.white, fontSize: 16 },
});
