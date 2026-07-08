import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType, type FlashMode } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { spacing, typography } from '@/constants/theme';
import { Button } from '@/components/Button';
import { useSessionStore } from '@/store/sessionStore';

export default function CaptureScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const setPhoto = useSessionStore((s) => s.setPhoto);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState<FlashMode>('off');
  const [capturing, setCapturing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const handleCapture = async () => {
    if (!cameraRef.current || capturing) return;
    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.85 });
      if (photo?.uri) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        setPhoto(photo.uri);
        router.replace('/preview');
      }
    } finally {
      setCapturing(false);
    }
  };

  const handlePickFromLibrary = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      allowsEditing: true,
      aspect: [4, 3],
    });
    if (result.canceled || !result.assets?.[0]) return;
    setPhoto(result.assets[0].uri);
    router.replace('/preview');
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.permissionContainer, { paddingTop: insets.top + spacing.lg }]}>
        <MaterialCommunityIcons name="camera" size={48} color="#F4EFE7" />
        <Text style={[typography.title, styles.permissionText]}>Camera access needed</Text>
        <Text style={[typography.body, styles.permissionBody]}>
          RoomVision needs your camera to photograph the room or wall you want to redesign.
        </Text>
        <View style={{ marginTop: spacing.lg, width: '100%', gap: spacing.sm }}>
          <Button label="Allow Camera Access" onPress={requestPermission} />
          <Button label="Choose from Library Instead" variant="secondary" onPress={handlePickFromLibrary} />
          <Button label="Cancel" variant="ghost" onPress={() => router.back()} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing={facing} flash={flash} />

      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <RoundButton icon="close" onPress={() => router.back()} />
        <RoundButton
          icon={flash === 'on' ? 'flash' : 'flash-off'}
          onPress={() => setFlash((f) => (f === 'on' ? 'off' : 'on'))}
        />
      </View>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable onPress={handlePickFromLibrary} hitSlop={12}>
          <MaterialCommunityIcons name="image-multiple" size={28} color="#FFFFFF" />
        </Pressable>

        <Pressable onPress={handleCapture} disabled={capturing} style={styles.shutterOuter}>
          <View style={[styles.shutterInner, { opacity: capturing ? 0.5 : 1 }]} />
        </Pressable>

        <Pressable onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))} hitSlop={12}>
          <MaterialCommunityIcons name="camera-flip" size={28} color="#FFFFFF" />
        </Pressable>
      </View>

      <BlurView intensity={40} tint="dark" style={[styles.hint, { top: insets.top + 64 }]}>
        <Text style={styles.hintText}>Frame the whole wall or room for the best suggestions</Text>
      </BlurView>
    </View>
  );
}

function RoundButton({ icon, onPress }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.roundButton}>
      <MaterialCommunityIcons name={icon} size={22} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  permissionContainer: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.lg },
  permissionText: { color: '#F4EFE7', marginTop: spacing.md, textAlign: 'center' },
  permissionBody: { color: '#C7BFB2', marginTop: spacing.sm, textAlign: 'center' },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xl,
  },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
  },
  hint: {
    position: 'absolute',
    alignSelf: 'center',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
    overflow: 'hidden',
  },
  hintText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
});
