import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, typography, radii, type Theme } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Card } from '@/components/Card';
import { TintedPhoto } from '@/components/TintedPhoto';
import { PaletteRow } from '@/components/PaletteRow';
import { useSessionStore } from '@/store/sessionStore';

export default function ResultsScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const analysis = useSessionStore((s) => s.analysis);

  useEffect(() => {
    if (!analysis) router.replace('/');
  }, [analysis, router]);

  if (!analysis) return null;

  return (
    <View style={{ flex: 1, backgroundColor: theme.paper }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.sm, paddingBottom: spacing.xxl }}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.replace('/')} hitSlop={10} style={styles.headerButton}>
            <MaterialCommunityIcons name="close" size={22} color={theme.ink} />
          </Pressable>
          <Text style={[typography.label, { color: theme.accent }]}>
            {analysis.source === 'demo' ? 'DEMO MODE' : 'YOUR RESULTS'}
          </Text>
          <View style={{ width: 22 }} />
        </View>

        <Text style={[typography.title, { color: theme.ink, marginTop: spacing.md }]}>
          {analysis.analysis.detectedRoomType}
        </Text>

        <Card style={{ marginTop: spacing.md }}>
          <Text style={[typography.body, { color: theme.ink }]}>{analysis.analysis.summary}</Text>

          <View style={{ marginTop: spacing.md }}>
            <InfoLine
              icon="white-balance-sunny"
              label={`${capitalize(analysis.analysis.naturalLight)} natural light`}
              theme={theme}
            />
            {analysis.analysis.standoutFeatures.slice(0, 2).map((f, i) => (
              <InfoLine key={`f-${i}`} icon="star-outline" label={f} theme={theme} />
            ))}
            {analysis.analysis.challenges.slice(0, 2).map((c, i) => (
              <InfoLine key={`c-${i}`} icon="alert-outline" label={c} theme={theme} />
            ))}
          </View>
        </Card>

        <Text style={[typography.title, { color: theme.ink, marginTop: spacing.xl, marginBottom: spacing.md }]}>
          {analysis.options.length} design directions
        </Text>

        {analysis.options.map((option) => (
          <Pressable
            key={option.id}
            onPress={() => router.push({ pathname: '/design/[id]', params: { id: option.id, source: 'session' } })}
          >
            <Card style={{ marginBottom: spacing.lg, padding: 0, overflow: 'hidden' }}>
              <TintedPhoto uri={analysis.sourcePhotoUri} tintHex={option.wallColor.hex} height={180} borderRadius={0} />
              <View style={{ padding: spacing.md }}>
                <View style={styles.optionHeaderRow}>
                  <Text style={[typography.subtitle, { color: theme.ink, flex: 1 }]}>{option.styleName}</Text>
                  <View style={[styles.confidenceBadge, { backgroundColor: theme.accentSoft }]}>
                    <Text style={[typography.caption, { color: theme.accent }]}>
                      {Math.round(option.confidence * 100)}% match
                    </Text>
                  </View>
                </View>
                <Text style={[typography.caption, { color: theme.inkSoft, marginTop: 2, marginBottom: spacing.sm }]}>
                  {option.tagline}
                </Text>
                <PaletteRow palette={option.palette} compact />
                <View style={styles.viewDetailsRow}>
                  <Text style={[typography.caption, { color: theme.ink, fontWeight: '700' }]}>View Details</Text>
                  <MaterialCommunityIcons name="chevron-right" size={16} color={theme.ink} />
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

function InfoLine({ icon, label, theme }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; theme: Theme }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: spacing.xs }}>
      <MaterialCommunityIcons name={icon} size={15} color={theme.inkSoft} style={{ marginTop: 2, marginRight: spacing.xs }} />
      <Text style={[typography.caption, { color: theme.inkSoft, flex: 1 }]}>{label}</Text>
    </View>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerButton: { width: 22 },
  optionHeaderRow: { flexDirection: 'row', alignItems: 'center' },
  confidenceBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: radii.pill },
  viewDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
});
