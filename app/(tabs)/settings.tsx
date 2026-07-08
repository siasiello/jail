import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, typography, radii } from '@/constants/theme';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useSettingsStore } from '@/store/settingsStore';

export default function SettingsScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const storedKey = useSettingsStore((s) => s.anthropicApiKey);
  const setAnthropicApiKey = useSettingsStore((s) => s.setAnthropicApiKey);
  const [draft, setDraft] = useState(storedKey ?? '');
  const [saving, setSaving] = useState(false);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const hasKey = !!storedKey;
  const dirty = draft.trim() !== (storedKey ?? '');

  const handleSave = async () => {
    setSaving(true);
    try {
      await setAnthropicApiKey(draft.trim() || null);
      setSavedJustNow(true);
      setTimeout(() => setSavedJustNow(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleClear = async () => {
    setDraft('');
    await setAnthropicApiKey(null);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={{ backgroundColor: theme.paper }}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: spacing.xxl }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[typography.display, { color: theme.ink }]}>Settings</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md }}>
          <MaterialCommunityIcons name="key" size={18} color={theme.ink} />
          <Text style={[typography.subtitle, { color: theme.ink, marginLeft: spacing.xs }]}>Anthropic API Key</Text>
        </View>

        <Card>
          <View style={styles.statusRow}>
            <MaterialCommunityIcons
              name={hasKey ? 'check-circle' : 'information-outline'}
              size={16}
              color={hasKey ? theme.success : theme.inkSoft}
            />
            <Text style={[typography.caption, { color: hasKey ? theme.success : theme.inkSoft, marginLeft: spacing.xs }]}>
              {hasKey ? 'AI mode active — using your key' : 'Demo mode — using generic style ideas'}
            </Text>
          </View>

          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="sk-ant-..."
            placeholderTextColor={theme.inkSoft}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            style={[
              styles.input,
              { borderColor: theme.line, color: theme.ink, backgroundColor: theme.paperDim, marginTop: spacing.md },
            ]}
          />

          <Text style={[typography.caption, { color: theme.inkSoft, marginTop: spacing.sm }]}>
            Get a key from console.anthropic.com. It's stored only on this device (Keychain / Keystore) and sent
            directly to Anthropic when you analyze a photo — this app has no backend server of its own.
          </Text>

          <View style={{ flexDirection: 'row', marginTop: spacing.lg, gap: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <Button
                label={savedJustNow ? 'Saved' : 'Save Key'}
                onPress={handleSave}
                disabled={!dirty}
                loading={saving}
                icon={savedJustNow ? 'check-circle' : undefined}
              />
            </View>
            {hasKey && (
              <View style={{ flex: 1 }}>
                <Button label="Remove Key" variant="secondary" onPress={handleClear} />
              </View>
            )}
          </View>
        </Card>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md }}>
          <MaterialCommunityIcons name="information-outline" size={18} color={theme.ink} />
          <Text style={[typography.subtitle, { color: theme.ink, marginLeft: spacing.xs }]}>About RoomVision</Text>
        </View>
        <Card>
          <Text style={[typography.body, { color: theme.ink }]}>
            RoomVision analyzes a photo of your room or wall and proposes style directions, color palettes, and
            decor suggestions. Without an API key it shows illustrative demo suggestions; with a key, results are
            generated from your actual photo using Claude's vision model.
          </Text>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  input: {
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 14,
  },
});
