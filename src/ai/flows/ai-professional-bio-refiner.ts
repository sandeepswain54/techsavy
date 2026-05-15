'use server';
/**
 * @fileOverview An AI agent that refines professional bios.
 *
 * - refineProfessionalBio - A function that generates a tailored professional elevator pitch.
 * - AiProfessionalBioRefinerInput - The input type for the refineProfessionalBio function.
 * - AiProfessionalBioRefinerOutput - The return type for the refineProfessionalBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProfessionalBioRefinerInputSchema = z.object({
  projectDescriptions: z
    .array(z.string())
    .describe('A list of project descriptions.'),
  skills: z.array(z.string()).describe('A list of technical skills.'),
});
export type AiProfessionalBioRefinerInput = z.infer<
  typeof AiProfessionalBioRefinerInputSchema
>;

const AiProfessionalBioRefinerOutputSchema = z.object({
  elevatorPitch: z
    .string()
    .describe('A concise, tailored professional elevator pitch.'),
});
export type AiProfessionalBioRefinerOutput = z.infer<
  typeof AiProfessionalBioRefinerOutputSchema
>;

export async function refineProfessionalBio(
  input: AiProfessionalBioRefinerInput
): Promise<AiProfessionalBioRefinerOutput> {
  return aiProfessionalBioRefinerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProfessionalBioRefinerPrompt',
  input: {schema: AiProfessionalBioRefinerInputSchema},
  output: {schema: AiProfessionalBioRefinerOutputSchema},
  prompt: `You are an expert career coach specialized in crafting compelling professional elevator pitches.

Your task is to analyze the provided project descriptions and skills, then generate a concise (3-4 sentences maximum), tailored professional elevator pitch suitable for an 'About' section of a portfolio website.

Focus on highlighting the user's key strengths, experiences, and potential value based on the given information.

Project Descriptions:
{{#each projectDescriptions}}
- {{{this}}}
{{/each}}

Skills:
{{#each skills}}
- {{{this}}}
{{/each}}

Generate the elevator pitch in the output.elevatorPitch field.`,
});

const aiProfessionalBioRefinerFlow = ai.defineFlow(
  {
    name: 'aiProfessionalBioRefinerFlow',
    inputSchema: AiProfessionalBioRefinerInputSchema,
    outputSchema: AiProfessionalBioRefinerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
