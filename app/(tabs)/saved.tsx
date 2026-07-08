import { FlatList, Pressable, StyleSheet, Text, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, typography, radii } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Card } from '@/components/Card';
import { TintedPhoto } from '@/components/TintedPhoto';
import { PaletteRow } from '@/components/PaletteRow';
import { useSavedDesignsStore } from '@/store/savedDesignsStore';
import type { SavedDesign } from '@/types/design';

export default function SavedScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const designs = useSavedDesignsStore((s) => s.designs);
  const removeDesign = useSavedDesignsStore((s) => s.remove);

  const confirmDelete = (design: SavedDesign) => {
    Alert.alert('Remove design?', `"${design.option.styleName}" will be removed from your saved list.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeDesign(design.option.id) },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.paper }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: spacing.sm }}>
        <Text style={[typography.display, { color: theme.ink }]}>Saved Designs</Text>
      </View>

      <FlatList
        data={designs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xxl }}
        ListEmptyComponent={
          <Card style={{ marginTop: spacing.lg }}>
            <Text style={[typography.body, { color: theme.inkSoft }]}>
              Nothing saved yet. Generate design ideas from the Home tab and tap the heart on any option you love.
            </Text>
          </Card>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/design/[id]', params: { id: item.option.id, source: 'saved' } })}
            onLongPress={() => confirmDelete(item)}
          >
            <Card style={{ marginBottom: spacing.md, padding: 0, overflow: 'hidden' }}>
              <View style={{ flexDirection: 'row' }}>
                <TintedPhoto
                  uri={item.sourcePhotoUri}
                  tintHex={item.option.wallColor.hex}
                  height={110}
                  borderRadius={0}
                />
                <View style={{ flex: 1, padding: spacing.md }}>
                  <Text style={[typography.subtitle, { color: theme.ink }]} numberOfLines={1}>
                    {item.option.styleName}
                  </Text>
                  <Text style={[typography.caption, { color: theme.inkSoft, marginTop: 2 }]} numberOfLines={2}>
                    {item.option.tagline}
                  </Text>
                  <View style={{ marginTop: spacing.sm }}>
                    <PaletteRow palette={item.option.palette.slice(0, 4)} compact />
                  </View>
                </View>
                <Pressable onPress={() => confirmDelete(item)} style={styles.deleteButton} hitSlop={10}>
                  <MaterialCommunityIcons name="trash-can-outline" size={18} color={theme.inkSoft} />
                </Pressable>
              </View>
            </Card>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  deleteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
});
