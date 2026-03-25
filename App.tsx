import { useFonts } from 'expo-font';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './src/types';
import { colors } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import IntroScreen from './src/screens/IntroScreen';
import DebriefPrimerScreen from './src/screens/DebriefPrimerScreen';
import CallScreen from './src/screens/CallScreen';
import PostCallScreen from './src/screens/PostCallScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    primary: colors.amber,
    border: 'transparent',
  },
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Rhymes: require('./assets/fonts/Rhymes.otf'),
    'Switzer-Regular': require('./assets/fonts/Switzer-Regular.otf'),
    'Switzer-Medium': require('./assets/fonts/Switzer-Medium.otf'),
    'Switzer-Semibold': require('./assets/fonts/Switzer-Semibold.otf'),
    'Switzer-Bold': require('./assets/fonts/Switzer-Bold.otf'),
  });

  if (!fontsLoaded) return null;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="DebriefPrimer" component={DebriefPrimerScreen} />
        <Stack.Screen name="Call" component={CallScreen} />
        <Stack.Screen name="PostCall" component={PostCallScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
