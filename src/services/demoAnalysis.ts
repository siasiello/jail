import { STYLE_PRESETS, STYLE_LIST } from '@/data/designStyles';
import type { DesignAnalysisResult, DesignOption, RoomAnalysis, RoomType } from '@/types/design';
import { ROOM_TYPES } from '@/types/design';
import { createId } from '@/utils/id';

const ROOM_DEFAULT_STYLES: Record<RoomType, string[]> = {
  living_room: ['modern_minimalist', 'scandinavian', 'mid_century'],
  bedroom: ['japandi', 'scandinavian', 'coastal'],
  kitchen: ['farmhouse', 'modern_minimalist', 'industrial'],
  dining_room: ['traditional', 'art_deco', 'mid_century'],
  home_office: ['industrial', 'modern_minimalist', 'japandi'],
  entryway: ['farmhouse', 'traditional', 'bohemian'],
  bathroom: ['coastal', 'modern_minimalist', 'japandi'],
  accent_wall: ['art_deco', 'bohemian', 'mid_century'],
};

function pickStyleIds(roomType: RoomType, requested: string[]): string[] {
  const valid = requested.filter((id) => id in STYLE_PRESETS);
  const defaults = ROOM_DEFAULT_STYLES[roomType] ?? ROOM_DEFAULT_STYLES.living_room;
  const combined = [...valid, ...defaults, ...STYLE_LIST.map((s) => s.id)];
  const unique: string[] = [];
  for (const id of combined) {
    if (!unique.includes(id)) unique.push(id);
    if (unique.length === 3) break;
  }
  return unique;
}

function buildAnalysis(roomType: RoomType): RoomAnalysis {
  const label = ROOM_TYPES.find((r) => r.id === roomType)?.label ?? 'space';
  return {
    detectedRoomType: label,
    naturalLight: 'medium',
    dominantExistingColors: ['Warm White', 'Neutral Beige'],
    standoutFeatures: ['Good wall space for a focal feature', 'Flexible furniture layout'],
    challenges: ['Lighting could be layered further', 'Walls are currently a blank neutral canvas'],
    summary: `This looks like a promising ${label.toLowerCase()} with a flexible, neutral starting point. Demo mode is showing generic style matches — connect an Anthropic API key in Settings for suggestions tailored to your actual photo.`,
  };
}

function toOption(styleId: string, index: number): DesignOption {
  const preset = STYLE_PRESETS[styleId as keyof typeof STYLE_PRESETS];
  return {
    id: createId('option'),
    styleId: preset.id,
    styleName: preset.name,
    tagline: preset.tagline,
    description: preset.description,
    confidence: Math.max(0.6, 0.92 - index * 0.08),
    palette: preset.palette,
    wallColor: preset.wallColor,
    lightingTips: preset.lightingTips,
    furniture: preset.furniture,
    decor: preset.decor,
    layoutTips: preset.layoutTips,
  };
}

export function buildDemoAnalysis(
  photoUri: string,
  roomType: RoomType,
  requestedStyleIds: string[]
): DesignAnalysisResult {
  const styleIds = pickStyleIds(roomType, requestedStyleIds);
  return {
    id: createId('analysis'),
    createdAt: Date.now(),
    sourcePhotoUri: photoUri,
    roomType,
    requestedStyles: requestedStyleIds,
    analysis: buildAnalysis(roomType),
    options: styleIds.map(toOption),
    source: 'demo',
  };
}
