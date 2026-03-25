import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fonts, colors, spacing } from '../theme';

export type TopicStatus = 'completed' | 'active' | 'pending';

export type Topic = {
  label: string;
  status: TopicStatus;
};

type Props = {
  topics: Topic[];
};

export default function TopicChecklist({ topics }: Props) {
  return (
    <View style={styles.container}>
      {topics.map((topic) => (
        <View key={topic.label} style={styles.row}>
          <View style={styles.icon}>
            {topic.status === 'completed' && (
              <Ionicons name="checkmark-circle" size={20} color={colors.green} />
            )}
            {topic.status === 'active' && (
              <Ionicons name="radio-button-on" size={20} color={colors.amber} />
            )}
            {topic.status === 'pending' && (
              <Ionicons name="remove-circle-outline" size={20} color="rgba(255,255,255,0.3)" />
            )}
          </View>
          <Text
            style={[
              styles.label,
              topic.status === 'pending' && styles.dimmed,
              topic.status === 'active' && styles.active,
            ]}
          >
            {topic.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  icon: {
    width: 24,
    alignItems: 'center',
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.text,
  },
  dimmed: {
    opacity: 0.4,
  },
  active: {
    color: colors.amber,
  },
});
