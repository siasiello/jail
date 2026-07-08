import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { radii } from '@/constants/theme';

interface TintedPhotoProps {
  uri: string;
  tintHex?: string;
  intensity?: number;
  height?: number;
  borderRadius?: number;
}

export function TintedPhoto({ uri, tintHex, intensity = 0.34, height = 260, borderRadius = radii.lg }: TintedPhotoProps) {
  return (
    <View style={[styles.container, { height, borderRadius }]}>
      <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      {tintHex && (
        <LinearGradient
          colors={[hexToRgba(tintHex, intensity * 0.7), hexToRgba(tintHex, intensity)]}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
      )}
    </View>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    width: '100%',
    backgroundColor: '#00000010',
  },
});
