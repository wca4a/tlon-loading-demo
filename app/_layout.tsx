import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <>
                          <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="watercooler" />
              <Stack.Screen name="watercooler-ii" />
              <Stack.Screen name="pill" />
              <Stack.Screen name="centered-pill" />
            </Stack>
      <StatusBar style="light" />
    </>
  );
}


