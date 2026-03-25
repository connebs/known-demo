import { Text, StyleSheet } from 'react-native';
import { fonts, colors } from '../theme';

type Props = {
  children: string;
  variant?: 'hero' | 'heading' | 'subheading';
  style?: object;
};

const variantStyles = {
  hero: { fontFamily: fonts.serif, fontSize: 32, color: colors.text },
  heading: { fontFamily: fonts.serif, fontSize: 28, color: colors.text },
  subheading: { fontFamily: fonts.serif, fontSize: 22, color: colors.text },
};

export default function Heading({ children, variant = 'heading', style }: Props) {
  return <Text style={[styles.base, variantStyles[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: {
    textAlign: 'center',
  },
});
