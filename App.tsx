import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './src/types';
import HomeScreen from './src/screens/HomeScreen';
import HowWasYourDateScreen from './src/screens/HowWasYourDateScreen';
import CallScreen from './src/screens/CallScreen';
import PostCallScreen from './src/screens/PostCallScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="HowWasYourDate" component={HowWasYourDateScreen} />
        <Stack.Screen name="Call" component={CallScreen} />
        <Stack.Screen name="PostCall" component={PostCallScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
