const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_VERSION = '2023-06-01';
const MODEL = 'claude-sonnet-5';

export class AnthropicError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'AnthropicError';
  }
}

interface VisionRequestArgs {
  apiKey: string;
  systemPrompt: string;
  userPrompt: string;
  imageBase64: string;
  mediaType: 'image/jpeg' | 'image/png';
  maxTokens?: number;
}

export async function requestVisionCompletion({
  apiKey,
  systemPrompt,
  userPrompt,
  imageBase64,
  mediaType,
  maxTokens = 4096,
}: VisionRequestArgs): Promise<string> {
  const response = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': ANTHROPIC_VERSION,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType,
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: userPrompt,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errBody = await response.json();
      detail = errBody?.error?.message ?? JSON.stringify(errBody);
    } catch {
      detail = await response.text().catch(() => '');
    }
    if (response.status === 401) {
      throw new AnthropicError('Your Anthropic API key was rejected. Check it in Settings.', 401);
    }
    if (response.status === 429) {
      throw new AnthropicError('Rate limited by Anthropic. Please wait a moment and try again.', 429);
    }
    throw new AnthropicError(`Anthropic request failed (${response.status}): ${detail}`, response.status);
  }

  const data = await response.json();
  const textBlock = data?.content?.find((block: { type: string }) => block.type === 'text');
  if (!textBlock?.text) {
    throw new AnthropicError('Anthropic returned an empty response.');
  }
  return textBlock.text as string;
}

export function extractJson<T>(raw: string): T {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenced ? fenced[1] : trimmed;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  const jsonSlice = start >= 0 && end >= 0 ? candidate.slice(start, end + 1) : candidate;
  try {
    return JSON.parse(jsonSlice) as T;
  } catch (e) {
    throw new AnthropicError('Could not parse the AI response as JSON.');
  }
}
