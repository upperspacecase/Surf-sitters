import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.sectionHeader}>Account</Text>
        <SettingsRow icon="person-outline" label="Personal information" />
        <SettingsRow icon="shield-checkmark-outline" label="Identity verification" />
        <SettingsRow icon="card-outline" label="Payment methods" />
        <SettingsRow icon="lock-closed-outline" label="Privacy & security" />

        <Text style={styles.sectionHeader}>Preferences</Text>
        <View style={styles.row}>
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <Text style={styles.rowLabel}>Push notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ true: colors.primary }}
          />
        </View>
        <View style={styles.row}>
          <Ionicons name="moon-outline" size={22} color={colors.text} />
          <Text style={styles.rowLabel}>Dark mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ true: colors.primary }}
          />
        </View>
        <SettingsRow icon="language-outline" label="Language" value="English" />
        <SettingsRow icon="cash-outline" label="Currency" value="EUR (€)" />

        <Text style={styles.sectionHeader}>Hosting</Text>
        <SettingsRow icon="home-outline" label="Host your home" />
        <SettingsRow icon="calendar-outline" label="Availability calendar" />
        <SettingsRow icon="pricetag-outline" label="Pricing" />

        <Text style={styles.sectionHeader}>Support</Text>
        <SettingsRow icon="help-circle-outline" label="Help centre" />
        <SettingsRow icon="chatbubble-outline" label="Contact us" />
        <SettingsRow icon="document-text-outline" label="Terms of service" />
        <SettingsRow icon="shield-outline" label="Privacy policy" />
        <SettingsRow icon="information-circle-outline" label="About SurfSit" />

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.deleteText}>Delete account</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SurfSit v1.0.0 (Build 1)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingsRow({ icon, label, value }: { icon: any; label: string; value?: string }) {
  return (
    <TouchableOpacity style={settingsRowStyles.container}>
      <Ionicons name={icon} size={22} color={colors.text} />
      <Text style={settingsRowStyles.label}>{label}</Text>
      {value && <Text style={settingsRowStyles.value}>{value}</Text>}
      <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
    </TouchableOpacity>
  );
}

const settingsRowStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  label: { ...typography.body, color: colors.text, flex: 1 },
  value: { ...typography.caption, color: colors.textSecondary },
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
  sectionHeader: {
    ...typography.captionBold, color: colors.textSecondary,
    textTransform: 'uppercase', letterSpacing: 0.5,
    marginTop: spacing.xxl, marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: spacing.md, borderBottomWidth: 1,
    borderBottomColor: colors.border, gap: spacing.md,
  },
  rowLabel: { ...typography.body, color: colors.text, flex: 1 },
  logoutButton: {
    marginTop: spacing.xxxl, paddingVertical: spacing.md, alignItems: 'center',
  },
  logoutText: { ...typography.bodyBold, color: colors.secondary, textDecorationLine: 'underline' },
  deleteButton: {
    marginTop: spacing.md, paddingVertical: spacing.md, alignItems: 'center',
  },
  deleteText: { ...typography.body, color: colors.error },
  version: {
    ...typography.small, color: colors.textLight, textAlign: 'center',
    marginTop: spacing.xl, marginBottom: spacing.xxxl,
  },
});
