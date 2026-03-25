import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { colors, fonts, radii } from '../theme';

type Props = {
  label: string;
  variant?: 'pill' | 'circle';
  onPress: () => void;
};

export default function GlassButton({ label, variant = 'pill', onPress }: Props) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  if (variant === 'circle') {
    return (
      <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
        <View style={styles.circleOuter}>
          <BlurView intensity={30} tint="light" style={styles.circleBlur}>
            <Text style={styles.circleLabel}>{label}</Text>
          </BlurView>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7} style={styles.pillOuter}>
      <BlurView intensity={30} tint="light" style={styles.pillBlur}>
        <Text style={styles.pillLabel}>{label}</Text>
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  circleOuter: {
    width: 88,
    height: 88,
    borderRadius: 44,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  circleBlur: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.glass,
  },
  circleLabel: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.text,
  },
  pillOuter: {
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  pillBlur: {
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: colors.glass,
  },
  pillLabel: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    color: colors.text,
  },
});
