import { extractJson, requestVisionCompletion, AnthropicError } from '@/services/anthropicClient';
import { aiResponseSchema } from '@/services/designSchema';
import { buildDemoAnalysis } from '@/services/demoAnalysis';
import { encodeImageForUpload } from '@/utils/image';
import { createId } from '@/utils/id';
import { ROOM_TYPES, type DesignAnalysisResult, type RoomType } from '@/types/design';

const SYSTEM_PROMPT = `You are an expert interior designer and colorist who reviews a photo of a real room or wall and proposes distinct, wearable design directions.
Always respond with ONLY a single JSON object matching the requested schema — no prose, no markdown fences.
Ground every suggestion in what is actually visible in the photo (existing furniture, wall condition, window placement, lighting, room shape). Do not invent architectural features that aren't visible.
Propose 3 genuinely distinct style directions (e.g. do not propose three variations of the same style). Every hex color must be a realistic, purchasable paint/fabric tone, not a pure primary.`;

function buildUserPrompt(roomType: RoomType, requestedStyles: string[]): string {
  const roomLabel = ROOM_TYPES.find((r) => r.id === roomType)?.label ?? roomType;
  const styleHint =
    requestedStyles.length > 0
      ? `The user is especially interested in these style directions if they suit the room: ${requestedStyles.join(', ')}.`
      : 'The user has no style preference yet — choose 3 directions that best fit what you see.';

  return `Room type: ${roomLabel}.
${styleHint}

Analyze the attached photo and return a single JSON object with this exact shape:
{
  "analysis": {
    "detectedRoomType": string,
    "naturalLight": "low" | "medium" | "bright",
    "dominantExistingColors": string[] (2-5 short color names describing what's currently in the photo),
    "standoutFeatures": string[] (1-4 things worth keeping/highlighting),
    "challenges": string[] (1-4 real limitations visible in the photo),
    "summary": string (2-3 sentences)
  },
  "options": [
    {
      "styleId": string (lowercase_snake_case short slug),
      "styleName": string,
      "tagline": string (one punchy sentence),
      "description": string (2-4 sentences explaining why this direction suits THIS room),
      "confidence": number between 0 and 1,
      "palette": [ { "hex": "#RRGGBB", "name": string, "role": "wall"|"trim"|"accent"|"furniture"|"textile" } ] (4-5 swatches),
      "wallColor": { "hex": "#RRGGBB", "name": string, "role": "wall" },
      "lightingTips": string[] (1-3),
      "furniture": [ { "item": string, "description": string, "placement": string, "estimatedCost": "budget"|"mid"|"splurge" } ] (2-3 items),
      "decor": [ { "item": string, "description": string, "placement": string, "estimatedCost": "budget"|"mid"|"splurge" } ] (2-3 items),
      "layoutTips": string[] (1-3)
    }
  ] (exactly 3 options)
}`;
}

export async function analyzeRoomPhoto(args: {
  photoUri: string;
  roomType: RoomType;
  requestedStyleIds: string[];
  apiKey: string | null;
}): Promise<DesignAnalysisResult> {
  const { photoUri, roomType, requestedStyleIds, apiKey } = args;

  if (!apiKey) {
    return buildDemoAnalysis(photoUri, roomType, requestedStyleIds);
  }

  const { base64, mediaType } = await encodeImageForUpload(photoUri);

  let rawText: string;
  try {
    rawText = await requestVisionCompletion({
      apiKey,
      systemPrompt: SYSTEM_PROMPT,
      userPrompt: buildUserPrompt(roomType, requestedStyleIds),
      imageBase64: base64,
      mediaType,
    });
  } catch (e) {
    if (e instanceof AnthropicError) throw e;
    throw new AnthropicError('Could not reach Anthropic. Check your connection and try again.');
  }

  const parsedJson = extractJson<unknown>(rawText);
  const validated = aiResponseSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AnthropicError('The AI response did not match the expected format. Please try again.');
  }

  const { analysis, options } = validated.data;

  return {
    id: createId('analysis'),
    createdAt: Date.now(),
    sourcePhotoUri: photoUri,
    roomType,
    requestedStyles: requestedStyleIds,
    analysis,
    options: options.map((option) => ({ ...option, id: createId('option') })),
    source: 'ai',
  };
}
