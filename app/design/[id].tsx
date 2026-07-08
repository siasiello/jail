import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { spacing, typography, radii, type Theme } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { TintedPhoto } from '@/components/TintedPhoto';
import { useSessionStore } from '@/store/sessionStore';
import { useSavedDesignsStore } from '@/store/savedDesignsStore';
import type { DecorSuggestion, DesignOption, RoomType } from '@/types/design';

export default function DesignDetailScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id, source } = useLocalSearchParams<{ id: string; source?: string }>();

  const analysis = useSessionStore((s) => s.analysis);
  const savedDesigns = useSavedDesignsStore((s) => s.designs);
  const saveDesign = useSavedDesignsStore((s) => s.save);
  const removeDesign = useSavedDesignsStore((s) => s.remove);
  const isSaved = useSavedDesignsStore((s) => s.isSaved);

  const shareRef = useRef<View>(null);
  const [sharing, setSharing] = useState(false);

  let option: DesignOption | undefined;
  let photoUri: string | undefined;
  let roomType: RoomType | undefined;

  if (source === 'saved') {
    const saved = savedDesigns.find((d) => d.option.id === id);
    option = saved?.option;
    photoUri = saved?.sourcePhotoUri;
    roomType = saved?.roomType;
  } else {
    option = analysis?.options.find((o) => o.id === id);
    photoUri = analysis?.sourcePhotoUri;
    roomType = analysis?.roomType;
  }

  useEffect(() => {
    if (!option || !photoUri) router.replace('/');
  }, [option, photoUri, router]);

  if (!option || !photoUri) return null;

  const saved = isSaved(option.id);

  const handleToggleSave = async () => {
    if (!option || !photoUri || !roomType) return;
    if (saved) {
      await removeDesign(option.id);
    } else {
      await saveDesign({
        id: option.id,
        savedAt: Date.now(),
        sourcePhotoUri: photoUri,
        roomType,
        option,
      });
    }
  };

  const handleShare = async () => {
    if (!shareRef.current || sharing) return;
    setSharing(true);
    try {
      const uri = await captureRef(shareRef, { format: 'png', quality: 0.92 });
      const available = await Sharing.isAvailableAsync();
      if (available) {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: `${option.styleName} mood board` });
      } else {
        Alert.alert('Sharing unavailable', 'Sharing is not supported on this device.');
      }
    } catch {
      Alert.alert('Could not share', 'Something went wrong creating the mood board image.');
    } finally {
      setSharing(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.paper }}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }}>
        <View ref={shareRef} collapsable={false} style={{ backgroundColor: theme.paper }}>
          <View style={{ height: 320 }}>
            <TintedPhoto uri={photoUri} tintHex={option.wallColor.hex} height={320} borderRadius={0} intensity={0.38} />
            <Pressable onPress={() => router.back()} style={[styles.backButton, { top: insets.top + spacing.sm }]}>
              <MaterialCommunityIcons name="arrow-left" size={20} color="#FFFFFF" />
            </Pressable>
          </View>

          <View style={{ padding: spacing.lg }}>
            <Text style={[typography.label, { color: theme.accent }]}>{Math.round(option.confidence * 100)}% MATCH</Text>
            <Text style={[typography.display, { color: theme.ink, marginTop: spacing.xs }]}>{option.styleName}</Text>
            <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.sm }]}>{option.tagline}</Text>

            <Card style={{ marginTop: spacing.lg }}>
              <Text style={[typography.body, { color: theme.ink }]}>{option.description}</Text>
            </Card>

            <SectionTitle theme={theme} icon="palette-swatch" label="Color Palette" />
            <Card>
              {option.palette.map((swatch, i) => (
                <View key={`${swatch.hex}-${i}`} style={[styles.swatchRow, i > 0 && { borderTopWidth: 1, borderTopColor: theme.line }]}>
                  <View style={[styles.swatchDot, { backgroundColor: swatch.hex, borderColor: theme.line }]} />
                  <View style={{ flex: 1, marginLeft: spacing.sm }}>
                    <Text style={[typography.caption, { color: theme.ink, fontWeight: '700' }]}>{swatch.name}</Text>
                    <Text style={[typography.caption, { color: theme.inkSoft }]}>
                      {roleLabel(swatch.role)} · {swatch.hex.toUpperCase()}
                    </Text>
                  </View>
                </View>
              ))}
            </Card>

            <SectionTitle theme={theme} icon="lightbulb-on-outline" label="Lighting Tips" />
            <Card>
              {option.lightingTips.map((tip, i) => (
                <BulletLine key={i} text={tip} theme={theme} last={i === option!.lightingTips.length - 1} />
              ))}
            </Card>

            <SectionTitle theme={theme} icon="sofa" label="Furniture" />
            {option.furniture.map((item, i) => (
              <DecorCard key={i} item={item} theme={theme} />
            ))}

            <SectionTitle theme={theme} icon="image-frame" label="Decor & Accents" />
            {option.decor.map((item, i) => (
              <DecorCard key={i} item={item} theme={theme} />
            ))}

            <SectionTitle theme={theme} icon="tune-variant" label="Layout Tips" />
            <Card>
              {option.layoutTips.map((tip, i) => (
                <BulletLine key={i} text={tip} theme={theme} last={i === option!.layoutTips.length - 1} />
              ))}
            </Card>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md, backgroundColor: theme.paper, borderTopColor: theme.line }]}>
        <View style={{ flex: 1, marginRight: spacing.sm }}>
          <Button
            label={saved ? 'Saved' : 'Save Design'}
            icon={saved ? 'heart' : 'heart-outline'}
            variant={saved ? 'primary' : 'secondary'}
            onPress={handleToggleSave}
          />
        </View>
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <Button label="Share" icon="share-variant" variant="secondary" onPress={handleShare} loading={sharing} />
        </View>
      </View>
    </View>
  );
}

function SectionTitle({ theme, icon, label }: { theme: Theme; icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md }}>
      <MaterialCommunityIcons name={icon} size={18} color={theme.ink} />
      <Text style={[typography.subtitle, { color: theme.ink, marginLeft: spacing.xs }]}>{label}</Text>
    </View>
  );
}

function BulletLine({ text, theme, last }: { text: string; theme: Theme; last?: boolean }) {
  return (
    <View style={[styles.bulletRow, !last && { marginBottom: spacing.sm }]}>
      <View style={[styles.bulletDot, { backgroundColor: theme.accent }]} />
      <Text style={[typography.body, { color: theme.ink, flex: 1 }]}>{text}</Text>
    </View>
  );
}

function DecorCard({ item, theme }: { item: DecorSuggestion; theme: Theme }) {
  return (
    <Card style={{ marginBottom: spacing.md }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Text style={[typography.subtitle, { color: theme.ink, flex: 1 }]}>{item.item}</Text>
        <View style={[styles.costBadge, { backgroundColor: theme.paperDim }]}>
          <Text style={[typography.caption, { color: theme.inkSoft }]}>{costLabel(item.estimatedCost)}</Text>
        </View>
      </View>
      <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.xs }]}>{item.description}</Text>
      <Text style={[typography.caption, { color: theme.ink, marginTop: spacing.sm, fontStyle: 'italic' }]}>
        Placement: {item.placement}
      </Text>
    </Card>
  );
}

function roleLabel(role: string) {
  return role.charAt(0).toUpperCase() + role.slice(1);
}

function costLabel(cost: DecorSuggestion['estimatedCost']) {
  return cost === 'budget' ? '$' : cost === 'mid' ? '$$' : '$$$';
}

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute',
    left: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
  swatchDot: { width: 32, height: 32, borderRadius: radii.sm, borderWidth: 1 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start' },
  bulletDot: { width: 6, height: 6, borderRadius: 3, marginTop: 7, marginRight: spacing.sm },
  costBadge: { paddingVertical: 3, paddingHorizontal: 8, borderRadius: radii.pill },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
});
