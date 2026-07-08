import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { radii, spacing, typography } from '@/constants/theme';
import type { ColorSwatch } from '@/types/design';

export function PaletteRow({ palette, compact }: { palette: ColorSwatch[]; compact?: boolean }) {
  const { theme } = useAppTheme();
  const size = compact ? 32 : 44;
  return (
    <View style={styles.row}>
      {palette.map((swatch, i) => (
        <View key={`${swatch.hex}-${i}`} style={[styles.item, { marginRight: compact ? spacing.sm : spacing.md }]}>
          <View
            style={[
              styles.swatch,
              { width: size, height: size, backgroundColor: swatch.hex, borderColor: theme.line },
            ]}
          />
          {!compact && (
            <Text numberOfLines={1} style={[typography.caption, { color: theme.inkSoft, marginTop: 4, maxWidth: 60 }]}>
              {swatch.name}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  item: { alignItems: 'center' },
  swatch: { borderRadius: radii.sm, borderWidth: 1 },
});
