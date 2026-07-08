import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, typography } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { useSessionStore } from '@/store/sessionStore';
import { ROOM_TYPES } from '@/types/design';
import { STYLE_LIST } from '@/data/designStyles';

export default function PreviewScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const photoUri = useSessionStore((s) => s.photoUri);
  const roomType = useSessionStore((s) => s.roomType);
  const selectedStyleIds = useSessionStore((s) => s.selectedStyleIds);
  const setRoomType = useSessionStore((s) => s.setRoomType);
  const toggleStyle = useSessionStore((s) => s.toggleStyle);

  useEffect(() => {
    if (!photoUri) router.replace('/');
  }, [photoUri, router]);

  if (!photoUri) return null;

  const canContinue = !!roomType;

  return (
    <View style={{ flex: 1, backgroundColor: theme.paper }}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
        <View style={{ height: 320 }}>
          <Image source={{ uri: photoUri }} style={StyleSheet.absoluteFill} contentFit="cover" />
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { top: insets.top + spacing.sm }]}
          >
            <MaterialCommunityIcons name="arrow-left" size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={{ padding: spacing.lg }}>
          <Text style={[typography.title, { color: theme.ink }]}>What room is this?</Text>
          <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.xs, marginBottom: spacing.md }]}>
            This helps tailor furniture and layout suggestions.
          </Text>
          <View style={styles.chipWrap}>
            {ROOM_TYPES.map((room) => (
              <Chip
                key={room.id}
                label={room.label}
                selected={roomType === room.id}
                onPress={() => setRoomType(room.id)}
              />
            ))}
          </View>

          <Text style={[typography.title, { color: theme.ink, marginTop: spacing.xl }]}>
            Any styles you're drawn to?
          </Text>
          <Text style={[typography.body, { color: theme.inkSoft, marginTop: spacing.xs, marginBottom: spacing.md }]}>
            Optional — pick up to 3, or skip and we'll suggest what fits best.
          </Text>
          <View style={styles.chipWrap}>
            {STYLE_LIST.map((style) => (
              <Chip
                key={style.id}
                label={style.name}
                selected={selectedStyleIds.includes(style.id)}
                onPress={() => toggleStyle(style.id)}
                disabled={selectedStyleIds.length >= 3 && !selectedStyleIds.includes(style.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md, backgroundColor: theme.paper, borderTopColor: theme.line }]}>
        <Button
          label="Generate Design Ideas"
          icon="creation"
          onPress={() => router.push('/analyzing')}
          disabled={!canContinue}
        />
      </View>
    </View>
  );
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
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
  },
});
