import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radii } from '../theme';
import { sessions, type Session } from '../data';
import type { ScreenProps } from '../types';

export default function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const [showPendingOnly, setShowPendingOnly] = useState(false);

  const filtered = showPendingOnly
    ? sessions.filter((s) => !s.feedbackGiven)
    : sessions;

  const renderItem = ({ item }: { item: Session }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Intro', { sessionId: item.id })}
    >
      <Image source={{ uri: item.avatarUrl }} style={styles.avatar} contentFit="cover" />
      <View style={styles.cardLeft}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={14} color={colors.textSecondary} />
          <Text style={styles.detail}>{item.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="time" size={14} color={colors.textSecondary} />
          <Text style={styles.detail}>{item.date}</Text>
        </View>
      </View>
      <View style={[styles.badge, item.feedbackGiven ? styles.badgeDone : styles.badgePending]}>
        {item.feedbackGiven ? (
          <Ionicons name="checkmark" size={14} color={colors.green} />
        ) : (
          <Ionicons name="chatbubble-ellipses" size={14} color={colors.amber} />
        )}
        <Text style={[styles.badgeText, item.feedbackGiven ? styles.badgeTextDone : styles.badgeTextPending]}>
          {item.feedbackGiven ? 'Done' : 'Pending'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Known</Text>

      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleButton, !showPendingOnly && styles.toggleActive]}
          onPress={() => setShowPendingOnly(false)}
        >
          <Text style={[styles.toggleText, !showPendingOnly && styles.toggleTextActive]}>All Sessions</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, showPendingOnly && styles.toggleActive]}
          onPress={() => setShowPendingOnly(true)}
        >
          <Text style={[styles.toggleText, showPendingOnly && styles.toggleTextActive]}>Give Feedback</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 32,
    color: colors.text,
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radii.md,
    padding: 4,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  toggleActive: {
    backgroundColor: colors.amber,
  },
  toggleText: {
    fontFamily: fonts.medium,
    color: colors.textSecondary,
    fontSize: 15,
  },
  toggleTextActive: {
    color: colors.background,
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  cardLeft: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    color: colors.text,
    marginBottom: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detail: {
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    fontSize: 14,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.sm,
  },
  badgeDone: {
    backgroundColor: colors.greenBg,
  },
  badgePending: {
    backgroundColor: 'rgba(196,149,106,0.15)',
  },
  badgeText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
  },
  badgeTextDone: {
    color: colors.green,
  },
  badgeTextPending: {
    color: colors.amber,
  },
});
