import { useEffect, useState, useCallback } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack, SplashScreen } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useSettingsStore } from '@/store/settingsStore';
import { useSavedDesignsStore } from '@/store/savedDesignsStore';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const { theme, scheme } = useAppTheme();
  const hydrateSettings = useSettingsStore((s) => s.hydrate);
  const hydrateSaved = useSavedDesignsStore((s) => s.hydrate);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([hydrateSettings(), hydrateSaved()])
      .catch(() => {})
      .finally(() => setReady(true));
  }, [hydrateSettings, hydrateSaved]);

  const onLayoutRootView = useCallback(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: theme.paper }}>
          <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.paper } }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="capture" options={{ presentation: 'fullScreenModal' }} />
            <Stack.Screen name="preview" />
            <Stack.Screen name="analyzing" options={{ gestureEnabled: false }} />
            <Stack.Screen name="results" />
            <Stack.Screen name="design/[id]" />
          </Stack>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
