import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useAppTheme } from '@/hooks/useAppTheme';
import { spacing, typography, radii } from '@/constants/theme';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PaletteRow } from '@/components/PaletteRow';
import { useSessionStore } from '@/store/sessionStore';
import { useSavedDesignsStore } from '@/store/savedDesignsStore';
import { useSettingsStore } from '@/store/settingsStore';

export default function HomeScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const reset = useSessionStore((s) => s.reset);
  const setPhoto = useSessionStore((s) => s.setPhoto);
  const savedDesigns = useSavedDesignsStore((s) => s.designs);
  const hasApiKey = !!useSettingsStore((s) => s.anthropicApiKey);

  const startWithCamera = () => {
    reset();
    router.push('/capture');
  };

  const startWithLibrary = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      allowsEditing: true,
      aspect: [4, 3],
    });
    if (result.canceled || !result.assets?.[0]) return;
    reset();
    setPhoto(result.assets[0].uri);
    router.push('/preview');
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.paper }}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: spacing.xxl }}
    >
      <Text style={[typography.label, { color: theme.accent }]}>ROOMVISION</Text>
      <Text style={[typography.display, { color: theme.ink, marginTop: spacing.xs }]}>
        Redesign any room from one photo
      </Text>
      <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.sm }]}>
        Snap a photo of a living space or a bare wall and get tailored style directions, color palettes, and decor
        picks in seconds.
      </Text>

      {!hasApiKey && (
        <Card style={[styles.noticeCard, { borderColor: theme.accentSoft, backgroundColor: theme.accentSoft }]}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <MaterialCommunityIcons name="information-outline" size={18} color={theme.accent} style={{ marginTop: 2 }} />
            <Text style={[typography.caption, { color: theme.ink, marginLeft: spacing.sm, flex: 1 }]}>
              You're in Demo Mode with generic style ideas. Add your Anthropic API key in Settings to get
              suggestions generated from your actual photo.
            </Text>
          </View>
        </Card>
      )}

      <View style={{ marginTop: spacing.xl, gap: spacing.md }}>
        <Button label="Take a Photo" icon="camera" onPress={startWithCamera} />
        <Button label="Choose from Library" icon="image-multiple" variant="secondary" onPress={startWithLibrary} />
      </View>

      <Text style={[typography.subtitle, { color: theme.ink, marginTop: spacing.xxl, marginBottom: spacing.md }]}>
        Recently saved
      </Text>
      {savedDesigns.length === 0 ? (
        <Card>
          <Text style={[typography.body, { color: theme.inkSoft }]}>
            Designs you save will show up here for quick reference — great for comparing options before you shop.
          </Text>
        </Card>
      ) : (
        savedDesigns.slice(0, 3).map((design) => (
          <Card key={design.id} style={{ marginBottom: spacing.md }}>
            <Text style={[typography.subtitle, { color: theme.ink }]}>{design.option.styleName}</Text>
            <Text style={[typography.caption, { color: theme.inkSoft, marginTop: 2, marginBottom: spacing.sm }]}>
              {design.option.tagline}
            </Text>
            <PaletteRow palette={design.option.palette} compact />
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  noticeCard: {
    marginTop: spacing.lg,
    borderRadius: radii.md,
  },
});
