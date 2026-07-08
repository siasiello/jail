import { useColorScheme } from 'react-native';
import { palette, darkPalette, type Theme } from '@/constants/theme';

export function useAppTheme(): { theme: Theme; scheme: 'light' | 'dark' } {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return { theme: scheme === 'dark' ? darkPalette : palette, scheme };
}
