export type RoomType =
  | 'living_room'
  | 'bedroom'
  | 'kitchen'
  | 'dining_room'
  | 'home_office'
  | 'entryway'
  | 'bathroom'
  | 'accent_wall';

export const ROOM_TYPES: { id: RoomType; label: string; icon: string }[] = [
  { id: 'living_room', label: 'Living Room', icon: 'sofa' },
  { id: 'bedroom', label: 'Bedroom', icon: 'bed' },
  { id: 'kitchen', label: 'Kitchen', icon: 'silverware-fork-knife' },
  { id: 'dining_room', label: 'Dining Room', icon: 'table-furniture' },
  { id: 'home_office', label: 'Home Office', icon: 'desk' },
  { id: 'entryway', label: 'Entryway', icon: 'door' },
  { id: 'bathroom', label: 'Bathroom', icon: 'shower' },
  { id: 'accent_wall', label: 'Wall / Decor', icon: 'image-frame' },
];

export type DesignStyleId =
  | 'modern_minimalist'
  | 'scandinavian'
  | 'japandi'
  | 'mid_century'
  | 'industrial'
  | 'bohemian'
  | 'coastal'
  | 'farmhouse'
  | 'art_deco'
  | 'traditional';

export interface ColorSwatch {
  hex: string;
  name: string;
  role: 'wall' | 'trim' | 'accent' | 'furniture' | 'textile';
}

export interface DecorSuggestion {
  item: string;
  description: string;
  placement: string;
  estimatedCost: 'budget' | 'mid' | 'splurge';
}

export interface DesignOption {
  id: string;
  styleId: DesignStyleId | string;
  styleName: string;
  tagline: string;
  description: string;
  confidence: number;
  palette: ColorSwatch[];
  wallColor: ColorSwatch;
  lightingTips: string[];
  furniture: DecorSuggestion[];
  decor: DecorSuggestion[];
  layoutTips: string[];
}

export interface RoomAnalysis {
  detectedRoomType: string;
  naturalLight: 'low' | 'medium' | 'bright';
  dominantExistingColors: string[];
  standoutFeatures: string[];
  challenges: string[];
  summary: string;
}

export interface DesignAnalysisResult {
  id: string;
  createdAt: number;
  sourcePhotoUri: string;
  roomType: RoomType;
  requestedStyles: string[];
  analysis: RoomAnalysis;
  options: DesignOption[];
  source: 'ai' | 'demo';
}

export interface SavedDesign {
  id: string;
  savedAt: number;
  sourcePhotoUri: string;
  roomType: RoomType;
  option: DesignOption;
  visualizationUri?: string;
}
