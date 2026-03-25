import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  imageUrl: string;
  blurIntensity?: number;
  children: React.ReactNode;
};

export default function ScreenBackground({ imageUrl, blurIntensity = 60, children }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <BlurView intensity={blurIntensity} tint="dark" style={StyleSheet.absoluteFill} />
      <LinearGradient
        colors={['rgba(26,16,8,0.7)', 'rgba(26,16,8,0.3)', 'rgba(26,16,8,0.7)']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.content}>{children}</SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1008',
  },
  content: {
    flex: 1,
    padding: 24,
  },
});
