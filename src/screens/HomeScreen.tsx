import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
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
      onPress={() => navigation.navigate('HowWasYourDate', { sessionId: item.id })}
    >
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
          <Ionicons name="chatbubble-ellipses" size={14} color={colors.primary} />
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
    padding: 24,
  },
  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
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
    backgroundColor: colors.primary,
  },
  toggleText: {
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#fff',
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLeft: {
    flex: 1,
    gap: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detail: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeDone: {
    backgroundColor: 'rgba(52, 199, 89, 0.15)',
  },
  badgePending: {
    backgroundColor: 'rgba(108, 99, 255, 0.15)',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  badgeTextDone: {
    color: colors.green,
  },
  badgeTextPending: {
    color: colors.primary,
  },
});
