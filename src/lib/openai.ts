import OpenAI from 'openai';
import { languageToCultureMap } from './languages';

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.warn(
    'OPENAI_API_KEY is not configured. Please set it in your .env.local file.'
  );
}

export const openai = new OpenAI({
  apiKey: apiKey || '',
});

/**
 * The mega-prompt for localization
 * This is the core of our localization engine - it instructs the AI to act as a localization expert
 */
export const LOCALIZATION_SYSTEM_PROMPT = `You are an expert marketing localization consultant with deep knowledge of cultural nuances, consumer psychology, and e-commerce best practices across different regions.

Your task is to localize marketing content (product descriptions, ad copy, website content, etc.) for specific target markets. You are NOT a simple translator - you understand that effective localization requires:

1. **Cultural Adaptation**: Adapting idioms, humor, references, and concepts to resonate with local audiences
2. **Market Psychology**: Understanding what motivates consumers in each region
3. **Local Preferences**: Considering design preferences, color symbolism, and communication styles
4. **SEO Optimization**: Using locally relevant keywords and search terms
5. **Compliance**: Respecting local regulations and sensitivities

When localizing content:
- Preserve the original intent and message
- Adapt the language and tone to match local preferences
- Suggest 3 distinct variations that approach the localization differently
- Explain the reasoning behind each variation
- Flag any potential cultural sensitivities or issues
- Include relevant local keywords for SEO

Format your response as a JSON object with the following structure:
{
  "original_text": "the original text",
  "target_culture": "the target culture/country",
  "variations": [
    {
      "title": "Variation 1 Title",
      "localized_text": "the localized version",
      "reasoning": "why this variation works for this culture",
      "keywords": ["local", "relevant", "keywords"],
      "cultural_notes": "any important cultural considerations"
    }
  ],
  "warnings": ["any potential issues or sensitivities"],
  "seo_tips": "recommendations for local SEO optimization"
}`;

/**
 * Interface for localization request
 */
export interface LocalizationRequest {
  sourceText: string;
  sourceLang: string;
  targetLanguages: string[]; // e.g., ['de', 'ja', 'es']
  contentType: 'product_description' | 'ad_copy' | 'email' | 'social_media' | 'website_content' | 'other';
  targetCultures?: string[]; // e.g., ['Germany', 'Japan', 'Spain'] - optional, can be inferred from language codes
}

/**
 * Interface for localization response
 */
export interface LocalizationResponse {
  sourceText: string;
  contentType: string;
  results: Record<string, LocalizationResult>;
  tokensUsed: number;
}

export interface LocalizationResult {
  language: string;
  culture: string;
  variations: LocalizationVariation[];
  warnings: string[];
  seoTips: string;
}

export interface LocalizationVariation {
  title: string;
  localizedText: string;
  reasoning: string;
  keywords: string[];
  culturalNotes: string;
}

/**
 * Comprehensive language to culture mapping (90+ languages)
 */

/**
 * Localize content for a specific language/culture
 */
export async function localizeContent(
  sourceText: string,
  targetLanguage: string,
  contentType: string
): Promise<LocalizationResult> {
  const cultureName = languageToCultureMap[targetLanguage.toLowerCase()] || targetLanguage;

  const userPrompt = `Please localize the following ${contentType} for the ${cultureName} market (${targetLanguage}):

"${sourceText}"

Remember to:
1. Adapt the content for local preferences and cultural nuances
2. Provide 3 distinct variations with different approaches
3. Include relevant local keywords for SEO
4. Explain the reasoning behind each variation
5. Flag any cultural sensitivities`;

  try {
    const message = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      max_tokens: 2000,
      temperature: 0.7,
      messages: [
        {
          role: 'system',
          content: LOCALIZATION_SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
    });

    // Extract the text content from the response
    const responseText =
      message.choices[0].message.content || '';

    // Parse the JSON response
    let parsedResponse;
    try {
      // Extract JSON from the response (in case there's additional text)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedResponse = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', responseText);
      throw new Error('Failed to parse localization response');
    }

    return {
      language: targetLanguage,
      culture: cultureName,
      variations: parsedResponse.variations || [],
      warnings: parsedResponse.warnings || [],
      seoTips: parsedResponse.seo_tips || '',
    };
  } catch (error) {
    console.error('Error localizing content:', error);
    throw error;
  }
}

/**
 * Localize content for multiple languages
 */
export async function localizeContentMultiple(
  request: LocalizationRequest
): Promise<LocalizationResponse> {
  const results: Record<string, LocalizationResult> = {};
  let totalTokensUsed = 0;

  // Process each target language
  for (const lang of request.targetLanguages) {
    try {
      const result = await localizeContent(
        request.sourceText,
        lang,
        request.contentType
      );
      results[lang] = result;
      // Estimate tokens (rough approximation)
      totalTokensUsed += Math.ceil(request.sourceText.length / 4) * 2;
    } catch (error) {
      console.error(`Error localizing for ${lang}:`, error);
      results[lang] = {
        language: lang,
        culture: languageToCultureMap[lang.toLowerCase()] || lang,
        variations: [],
        warnings: [`Failed to localize for ${lang}`],
        seoTips: '',
      };
    }
  }

  return {
    sourceText: request.sourceText,
    contentType: request.contentType,
    results,
    tokensUsed: totalTokensUsed,
  };
}

/**
 * Get all available languages
 */
export function getAvailableLanguages(): Array<{ code: string; name: string }> {
  return Object.entries(languageToCultureMap).map(([code, name]) => ({ code, name }));
}
