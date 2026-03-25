import { View, Text, StyleSheet } from 'react-native';
import { fonts, colors } from '../theme';

type Props = {
  date: string;
  location: string;
};

export default function DateMetadata({ date, location }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{date}</Text>
      <Text style={styles.text}>{location}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 2,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
