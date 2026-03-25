import { Text, StyleSheet } from 'react-native';
import { typography } from '../theme';

type Props = {
  seconds: number;
};

export default function Timer({ seconds }: Props) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  const display = `${m}:${s.toString().padStart(2, '0')}`;

  return <Text style={styles.text}>{display}</Text>;
}

const styles = StyleSheet.create({
  text: {
    ...typography.timer,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
});
