'use server';
/**
 * @fileOverview An AI agent that generates catchy, character-limited subtitles and link descriptions.
 *
 * - generateBioDescriptions - A function that handles the bio description generation process.
 * - GenerateBioDescriptionsInput - The input type for the generateBioDescriptions function.
 * - GenerateBioDescriptionsOutput - The return type for the generateBioDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LinkInputSchema = z.object({
  name: z.string().describe('The name or title of the link (e.g., "TELEGRAM CHANNEL").'),
  url: z.string().url().describe('The URL that the link points to.'),
});

const GenerateBioDescriptionsInputSchema = z.object({
  persona: z
    .string()
    .describe(
      'A detailed description of the user\'s brand or persona (e.g., "a tech enthusiast, hacker aesthetic, minimal premium UI").'
    ),
  maxSubtitleLength: z
    .number()
    .int()
    .positive()
    .describe('Maximum character limit for the generated subtitle.'),
  maxDescriptionLength: z
    .number()
    .int()
    .positive()
    .describe('Maximum character limit for each generated link description.'),
  links: z.array(LinkInputSchema).describe('An array of links requiring descriptions.'),
});
export type GenerateBioDescriptionsInput = z.infer<typeof GenerateBioDescriptionsInputSchema>;

const LinkDescriptionOutputSchema = z.object({
  name: z.string().describe('The original name or title of the link.'),
  url: z.string().url().describe('The original URL of the link.'),
  description: z.string().describe('The generated catchy description for the link, respecting character limits.'),
});

const GenerateBioDescriptionsOutputSchema = z.object({
  subtitle: z.string().describe('A catchy, character-limited subtitle for the Link-in-Bio page.'),
  linkDescriptions: z.array(LinkDescriptionOutputSchema).describe('An array of generated descriptions for each link.'),
});
export type GenerateBioDescriptionsOutput = z.infer<typeof GenerateBioDescriptionsOutputSchema>;

export async function generateBioDescriptions(
  input: GenerateBioDescriptionsInput
): Promise<GenerateBioDescriptionsOutput> {
  return generateBioDescriptionsFlow(input);
}

const generateBioDescriptionsPrompt = ai.definePrompt({
  name: 'generateBioDescriptionsPrompt',
  input: {schema: GenerateBioDescriptionsInputSchema},
  output: {schema: GenerateBioDescriptionsOutputSchema},
  prompt: `You are a marketing AI expert specializing in crafting concise and engaging link-in-bio content.
Your goal is to generate a catchy subtitle and short descriptions for a set of links, tailored to a specific brand persona.

Brand Persona: {{{persona}}}

Instructions:
1. Generate a compelling subtitle for the Link-in-Bio page. It must be no more than {{{maxSubtitleLength}}} characters long.
2. For each link provided, generate a short, catchy description. Each description must be no more than {{{maxDescriptionLength}}} characters long.
3. Ensure all generated content aligns with the given brand persona and hacker/cyberpunk vibe.
4. Output the response strictly as a JSON object matching the following structure:

Output JSON structure:

{{json output.schema}}

Links to describe:
{{#each links}}
- Name: {{{name}}}
- URL: {{{url}}}
{{/each}}`,
});

const generateBioDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateBioDescriptionsFlow',
    inputSchema: GenerateBioDescriptionsInputSchema,
    outputSchema: GenerateBioDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await generateBioDescriptionsPrompt(input);
    return output!;
  }
);
