import * as FileSystem from 'expo-file-system/legacy';

export interface EncodedImage {
  base64: string;
  mediaType: 'image/jpeg' | 'image/png';
}

function guessMediaType(uri: string): 'image/jpeg' | 'image/png' {
  return uri.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
}

export async function encodeImageForUpload(uri: string): Promise<EncodedImage> {
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return { base64, mediaType: guessMediaType(uri) };
}
