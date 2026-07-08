import { z } from 'zod';

const hex = z.string().regex(/^#([0-9a-fA-F]{6})$/, 'must be a 6-digit hex color');

export const colorSwatchSchema = z.object({
  hex,
  name: z.string().min(1),
  role: z.enum(['wall', 'trim', 'accent', 'furniture', 'textile']),
});

export const decorSuggestionSchema = z.object({
  item: z.string().min(1),
  description: z.string().min(1),
  placement: z.string().min(1),
  estimatedCost: z.enum(['budget', 'mid', 'splurge']),
});

export const designOptionSchema = z.object({
  styleId: z.string().min(1),
  styleName: z.string().min(1),
  tagline: z.string().min(1),
  description: z.string().min(1),
  confidence: z.number().min(0).max(1),
  palette: z.array(colorSwatchSchema).min(3).max(6),
  wallColor: colorSwatchSchema,
  lightingTips: z.array(z.string().min(1)).min(1).max(4),
  furniture: z.array(decorSuggestionSchema).min(1).max(4),
  decor: z.array(decorSuggestionSchema).min(1).max(4),
  layoutTips: z.array(z.string().min(1)).min(1).max(4),
});

export const roomAnalysisSchema = z.object({
  detectedRoomType: z.string().min(1),
  naturalLight: z.enum(['low', 'medium', 'bright']),
  dominantExistingColors: z.array(z.string().min(1)).min(1).max(6),
  standoutFeatures: z.array(z.string().min(1)).min(1).max(5),
  challenges: z.array(z.string().min(1)).min(1).max(5),
  summary: z.string().min(1),
});

export const aiResponseSchema = z.object({
  analysis: roomAnalysisSchema,
  options: z.array(designOptionSchema).min(2).max(4),
});

export type AiResponse = z.infer<typeof aiResponseSchema>;
