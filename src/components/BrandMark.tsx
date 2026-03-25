import { Text, StyleSheet } from 'react-native';
import { typography } from '../theme';

export default function BrandMark() {
  return <Text style={[typography.brand, styles.text]}>known</Text>;
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    textTransform: 'lowercase',
  },
});
