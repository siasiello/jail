import { StyleSheet, View, type ViewProps } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';
import { radii, spacing } from '@/constants/theme';

export function Card({ style, ...rest }: ViewProps) {
  const { theme } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.line },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
});
