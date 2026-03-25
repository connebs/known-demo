import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Intro: { sessionId: string };
  DebriefPrimer: { sessionId: string; response: 'yes' | 'no' };
  Call: { sessionId: string };
  PostCall: undefined;
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;
