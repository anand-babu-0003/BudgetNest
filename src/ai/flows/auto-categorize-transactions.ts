'use server';
/**
 * @fileOverview Automatically categorizes transactions based on past user data.
 *
 * - autoCategorizeTransaction - A function that automatically categorizes a transaction.
 * - AutoCategorizeTransactionInput - The input type for the autoCategorizeTransaction function.
 * - AutoCategorizeTransactionOutput - The return type for the autoCategorizeTransaction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoCategorizeTransactionInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the transaction.'),
  pastTransactions: z.array(
    z.object({
      description: z.string(),
      category: z.string(),
    })
  ).describe('The past transactions data of the user with description and category.'),
});
export type AutoCategorizeTransactionInput = z.infer<
  typeof AutoCategorizeTransactionInputSchema
>;

const AutoCategorizeTransactionOutputSchema = z.object({
  category: z.string().describe('The predicted category of the transaction.'),
});
export type AutoCategorizeTransactionOutput = z.infer<
  typeof AutoCategorizeTransactionOutputSchema
>;

export async function autoCategorizeTransaction(
  input: AutoCategorizeTransactionInput
): Promise<AutoCategorizeTransactionOutput> {
  return autoCategorizeTransactionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autoCategorizeTransactionPrompt',
  input: {schema: AutoCategorizeTransactionInputSchema},
  output: {schema: AutoCategorizeTransactionOutputSchema},
  prompt: `You are a personal finance expert. Based on the user's past transaction data, you will predict the category of a new transaction.

Past Transactions:
{{#each pastTransactions}}
- Description: {{this.description}}, Category: {{this.category}}
{{/each}}

Transaction Description: {{transactionDescription}}

Category:`,
});

const autoCategorizeTransactionFlow = ai.defineFlow(
  {
    name: 'autoCategorizeTransactionFlow',
    inputSchema: AutoCategorizeTransactionInputSchema,
    outputSchema: AutoCategorizeTransactionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
