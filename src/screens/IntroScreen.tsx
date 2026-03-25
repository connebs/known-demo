import { View, StyleSheet } from 'react-native';
import { getSession } from '../data';
import type { ScreenProps } from '../types';
import ScreenBackground from '../components/ScreenBackground';
import Avatar from '../components/Avatar';
import Heading from '../components/Heading';
import DateMetadata from '../components/DateMetadata';
import GlassButton from '../components/GlassButton';
import { spacing } from '../theme';

export default function IntroScreen({ navigation, route }: ScreenProps<'Intro'>) {
  const session = getSession(route.params.sessionId);
  if (!session) return null;

  return (
    <ScreenBackground imageUrl={session.backgroundUrl}>
      <View style={styles.container}>
        <DateMetadata date={session.date} location={session.location} />

        <View style={styles.center}>
          <Avatar uri={session.avatarUrl} size="lg" />
          <Heading variant="hero">{`Would you meet\n${session.name} again?`}</Heading>
        </View>

        <View style={styles.buttons}>
          <GlassButton
            label="Yes"
            variant="circle"
            onPress={() =>
              navigation.navigate('DebriefPrimer', { sessionId: session.id, response: 'yes' })
            }
          />
          <GlassButton
            label="No"
            variant="circle"
            onPress={() =>
              navigation.navigate('DebriefPrimer', { sessionId: session.id, response: 'no' })
            }
          />
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  center: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
});
