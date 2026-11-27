import type { ImageURISource } from 'react-native';

export type CharacterId = 'char1' | 'char2';

// One place to change when the laptop's LAN IP changes.
export const IMAGE_SERVER_URL = 'http://10.156.226.171:3000';

// The server currently has image1.png (JPEG bytes).
// If you rename it to image1.jpg, change this path to image1.jpg.
export const CHARACTER_IMAGE_SOURCES: Record<CharacterId, ImageURISource> = {
  char1: { uri: `${IMAGE_SERVER_URL}/images/image1.png` },
  char2: { uri: `${IMAGE_SERVER_URL}/images/image2.png` },
};
