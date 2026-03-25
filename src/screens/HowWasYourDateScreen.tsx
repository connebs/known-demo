import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { getSession } from '../data';
import type { ScreenProps } from '../types';

export default function HowWasYourDateScreen({ navigation, route }: ScreenProps<'HowWasYourDate'>) {
  const session = getSession(route.params.sessionId);

  if (!session) return null;

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={24} color={colors.text} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.heading}>How was your date?</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="person" size={20} color={colors.textSecondary} />
            <Text style={styles.label}>With</Text>
            <Text style={styles.value}>{session.name}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="location" size={20} color={colors.textSecondary} />
            <Text style={styles.label}>At</Text>
            <Text style={styles.value}>{session.location}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="time" size={20} color={colors.textSecondary} />
            <Text style={styles.label}>When</Text>
            <Text style={styles.value}>{session.date}</Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          Tell us about your experience in a quick voice call.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Call', { sessionId: session.id })}
      >
        <Ionicons name="call" size={20} color="#fff" />
        <Text style={styles.buttonText}>Share Feedback</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: -8,
    marginBottom: 8,
  },
  backText: {
    color: colors.text,
    fontSize: 17,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    gap: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
