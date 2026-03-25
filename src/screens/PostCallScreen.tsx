import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radii } from '../theme';
import GlassButton from '../components/GlassButton';
import BrandMark from '../components/BrandMark';
import type { ScreenProps } from '../types';

export default function PostCallScreen({ navigation }: ScreenProps<'PostCall'>) {
  return (
    <SafeAreaView style={styles.container}>
      <BrandMark />

      <View style={styles.content}>
        <Ionicons name="checkmark-circle" size={80} color={colors.green} />
        <Text style={styles.heading}>Call Complete</Text>
        <Text style={styles.subtitle}>Thanks for sharing your feedback</Text>
      </View>

      <GlassButton
        label="Done"
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Home' }] })}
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  heading: {
    fontFamily: fonts.serif,
    fontSize: 28,
    color: colors.text,
    marginTop: 8,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.textSecondary,
  },
});
