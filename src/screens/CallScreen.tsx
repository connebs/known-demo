import { useEffect, useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { getSession } from '../data';
import type { ScreenProps } from '../types';
import ScreenBackground from '../components/ScreenBackground';
import Avatar from '../components/Avatar';
import Timer from '../components/Timer';
import Marquee from '../components/Marquee';
import TopicChecklist, { type Topic } from '../components/TopicChecklist';
import GlassButton from '../components/GlassButton';
import { spacing } from '../theme';

const TOPICS: string[] = [
  'First impressions',
  'Conversation quality',
  'Overall vibe',
  'Would you go again?',
];

export default function CallScreen({ navigation, route }: ScreenProps<'Call'>) {
  const session = getSession(route.params.sessionId);
  const [seconds, setSeconds] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    interval.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      if (interval.current) clearInterval(interval.current);
    };
  }, []);

  useEffect(() => {
    if (activeIndex >= TOPICS.length) return;
    const timeout = setTimeout(() => setActiveIndex((i) => i + 1), 5000 + activeIndex * 2000);
    return () => clearTimeout(timeout);
  }, [activeIndex]);

  const topics: Topic[] = TOPICS.map((label, i) => ({
    label,
    status: i < activeIndex ? 'completed' : i === activeIndex ? 'active' : 'pending',
  }));

  const endCall = () => {
    if (interval.current) clearInterval(interval.current);
    navigation.replace('PostCall');
  };

  if (!session) return null;

  return (
    <ScreenBackground imageUrl={session.backgroundUrl} blurIntensity={80}>
      <View style={styles.container}>
        <Marquee />

        <View style={styles.center}>
          <Avatar uri={session.avatarUrl} size="sm" />
          <Timer seconds={seconds} />
          <TopicChecklist topics={topics} />
        </View>

        <View style={styles.buttons}>
          <GlassButton label="End call" onPress={endCall} />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: spacing.xl,
  },
  center: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  buttons: {
    gap: spacing.md,
  },
});
