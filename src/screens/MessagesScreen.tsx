import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types';
import { colors, spacing, borderRadius, typography } from '../utils/theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;

function timeAgo(timestamp: string): string {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return then.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' });
}

export default function MessagesScreen() {
  const navigation = useNavigation<Nav>();
  const { conversations, user } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
      </View>

      {conversations.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>💬</Text>
          <Text style={styles.emptyTitle}>No messages yet</Text>
          <Text style={styles.emptyText}>
            When you contact a host or receive a booking request, your messages will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const otherUser = item.participants.find(p => p.id !== user.id) || item.participants[0];
            const isUnread = item.unreadCount > 0;

            return (
              <TouchableOpacity
                style={styles.conversationRow}
                onPress={() => navigation.navigate('ChatDetail', { conversationId: item.id })}
                activeOpacity={0.7}
              >
                <View style={styles.avatarContainer}>
                  <Image source={{ uri: otherUser.avatar }} style={styles.avatar} />
                  {isUnread && <View style={styles.unreadDot} />}
                </View>
                <View style={styles.messageContent}>
                  <View style={styles.messageHeader}>
                    <Text style={[styles.name, isUnread && styles.nameUnread]}>
                      {otherUser.name}
                    </Text>
                    <Text style={[styles.time, isUnread && styles.timeUnread]}>
                      {timeAgo(item.lastMessage.timestamp)}
                    </Text>
                  </View>
                  {item.listing && (
                    <Text style={styles.listingRef} numberOfLines={1}>
                      {item.listing.location.city} · {item.listing.title}
                    </Text>
                  )}
                  <Text
                    style={[styles.lastMessage, isUnread && styles.lastMessageUnread]}
                    numberOfLines={1}
                  >
                    {item.lastMessage.senderId === user.id ? 'You: ' : ''}
                    {item.lastMessage.text}
                  </Text>
                </View>
                {item.listing && (
                  <Image
                    source={{ uri: item.listing.photos[0] }}
                    style={styles.listingThumb}
                  />
                )}
              </TouchableOpacity>
            );
          }}
        />
      )}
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
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
  },
  conversationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  unreadDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
  },
  messageContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    ...typography.bodyBold,
    color: colors.text,
  },
  nameUnread: {
    fontWeight: '700',
  },
  time: {
    ...typography.small,
    color: colors.textSecondary,
  },
  timeUnread: {
    color: colors.primary,
    fontWeight: '600',
  },
  listingRef: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: 1,
  },
  lastMessage: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  lastMessageUnread: {
    color: colors.text,
    fontWeight: '500',
  },
  listingThumb: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.sm,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
