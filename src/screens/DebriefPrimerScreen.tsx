import { View, StyleSheet } from 'react-native';
import { getSession } from '../data';
import type { ScreenProps } from '../types';
import ScreenBackground from '../components/ScreenBackground';
import Avatar from '../components/Avatar';
import Heading from '../components/Heading';
import BrandMark from '../components/BrandMark';
import GlassButton from '../components/GlassButton';
import { spacing } from '../theme';

export default function DebriefPrimerScreen({ navigation, route }: ScreenProps<'DebriefPrimer'>) {
  const { sessionId, response } = route.params;
  const session = getSession(sessionId);
  if (!session) return null;

  const heading =
    response === 'yes'
      ? "So happy for you,\nlet's debrief?"
      : 'How can we do\nbetter next time?';

  return (
    <ScreenBackground imageUrl={session.backgroundUrl}>
      <View style={styles.container}>
        <BrandMark />

        <View style={styles.center}>
          <Heading variant="heading">{heading}</Heading>
          <Avatar uri={session.avatarUrl} size="md" badge={response} />
        </View>

        <View style={styles.buttons}>
          <GlassButton
            label="Give us feedback"
            onPress={() => navigation.navigate('Call', { sessionId })}
          />
          <GlassButton
            label="Ask me later"
            onPress={() => navigation.navigate('Home')}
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
    alignItems: 'stretch',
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
