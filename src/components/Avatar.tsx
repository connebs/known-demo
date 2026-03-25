import { StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { colors, fonts } from '../theme';

const sizes = { sm: 64, md: 120, lg: 160 } as const;

type Props = {
  uri: string;
  size?: keyof typeof sizes;
  badge?: 'yes' | 'no';
};

export default function Avatar({ uri, size = 'md', badge }: Props) {
  const dim = sizes[size];
  const badgeSize = dim * 0.22;

  return (
    <View style={{ width: dim, height: dim }}>
      <Image
        source={{ uri }}
        style={[styles.image, { width: dim, height: dim, borderRadius: dim / 2 }]}
        contentFit="cover"
      />
      {badge && (
        <View
          style={[
            styles.badge,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: badgeSize / 2,
              backgroundColor: badge === 'yes' ? colors.green : colors.red,
            },
          ]}
        >
          <Text style={[styles.badgeText, { fontSize: badgeSize * 0.5 }]}>
            {badge === 'yes' ? '✓' : '✗'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#1A1008',
  },
  badgeText: {
    color: '#fff',
    fontFamily: fonts.bold,
  },
});
