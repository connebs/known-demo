import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { fonts, colors } from '../theme';

type Props = {
  text?: string;
};

const ITEM_WIDTH = 200;

export default function Marquee({ text = 'DEBRIEFING' }: Props) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-ITEM_WIDTH, { duration: 4000, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const separator = '   •   ';
  const repeatedText = `${text}${separator}`.repeat(8);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.row, animatedStyle]}>
        <Text style={styles.text} numberOfLines={1}>
          {repeatedText}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    height: 24,
  },
  row: {
    flexDirection: 'row',
  },
  text: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.textSecondary,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
});
