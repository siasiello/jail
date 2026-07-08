import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, typography } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Button } from '@/components/Button';
import { useSessionStore } from '@/store/sessionStore';
import { useSettingsStore } from '@/store/settingsStore';
import { analyzeRoomPhoto } from '@/services/designAnalysisService';

const STEPS = [
  'Looking at your photo...',
  'Reading light, layout, and existing colors...',
  'Matching design styles that fit the space...',
  'Building color palettes and decor picks...',
];

export default function AnalyzingScreen() {
  const { theme } = useAppTheme();
  const router = useRouter();
  const photoUri = useSessionStore((s) => s.photoUri);
  const roomType = useSessionStore((s) => s.roomType);
  const selectedStyleIds = useSessionStore((s) => s.selectedStyleIds);
  const setAnalysis = useSessionStore((s) => s.setAnalysis);
  const setError = useSessionStore((s) => s.setError);
  const error = useSessionStore((s) => s.error);
  const apiKey = useSettingsStore((s) => s.anthropicApiKey);
  const [stepIndex, setStepIndex] = useState(0);
  const ranOnce = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (ranOnce.current) return;
    ranOnce.current = true;
    if (!photoUri || !roomType) {
      router.replace('/');
      return;
    }
    setError(null);
    analyzeRoomPhoto({ photoUri, roomType, requestedStyleIds: selectedStyleIds, apiKey })
      .then((result) => {
        setAnalysis(result);
        router.replace('/results');
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : 'Something went wrong analyzing your photo.');
      });
  }, [photoUri, roomType, selectedStyleIds, apiKey, router, setAnalysis, setError]);

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: theme.paper }]}>
        <MaterialCommunityIcons name="alert-circle-outline" size={40} color={theme.danger} />
        <Text style={[typography.title, { color: theme.ink, marginTop: spacing.md, textAlign: 'center' }]}>
          We hit a snag
        </Text>
        <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.sm, textAlign: 'center' }]}>
          {error}
        </Text>
        <View style={{ marginTop: spacing.xl, width: '100%', gap: spacing.sm }}>
          <Button
            label="Try Again"
            onPress={() => {
              ranOnce.current = false;
              setError(null);
              setStepIndex(0);
            }}
          />
          <Button label="Back to Photo" variant="secondary" onPress={() => router.replace('/preview')} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.paper }]}>
      <View style={[styles.iconWrap, { backgroundColor: theme.accentSoft }]}>
        <MaterialCommunityIcons name="creation" size={32} color={theme.accent} />
      </View>
      <Text style={[typography.title, { color: theme.ink, marginTop: spacing.lg, textAlign: 'center' }]}>
        Designing your options
      </Text>
      <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.sm, textAlign: 'center' }]}>
        {STEPS[stepIndex]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
