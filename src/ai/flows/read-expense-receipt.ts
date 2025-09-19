'use server';
/**
 * @fileOverview Reads transaction details from a receipt image.
 *
 * - readExpenseReceipt - A function that extracts expense details from a receipt image.
 * - ReadExpenseReceiptInput - The input type for the readExpenseReceipt function.
 * - ReadExpenseReceiptOutput - The return type for the readExpenseReceipt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { autoCategorizeTransaction, AutoCategorizeTransactionInput } from './auto-categorize-transactions';
import { pastTransactionsForAI } from '@/lib/data';

const ReadExpenseReceiptInputSchema = z.object({
  receiptDataUri: z
    .string()
    .describe(
      "A photo of a receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ReadExpenseReceiptInput = z.infer<typeof ReadExpenseReceiptInputSchema>;

const ReadExpenseReceiptOutputSchema = z.object({
    description: z.string().describe("The merchant or description of the expense."),
    amount: z.number().describe("The total amount of the expense."),
    category: z.string().describe("The suggested category for the expense."),
});
export type ReadExpenseReceiptOutput = z.infer<typeof ReadExpenseReceiptOutputSchema>;

export async function readExpenseReceipt(
  input: ReadExpenseReceiptInput
): Promise<ReadExpenseReceiptOutput> {
  return readExpenseReceiptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'readExpenseReceiptPrompt',
  input: {schema: ReadExpenseReceiptInputSchema},
  output: {schema: z.object({
    description: z.string().describe("The merchant or description of the expense."),
    amount: z.number().describe("The total amount of the expense."),
  })},
  prompt: `You are an expert receipt reader. Extract the merchant name and total amount from the provided receipt image.

Receipt: {{media url=receiptDataUri}}`,
});

const readExpenseReceiptFlow = ai.defineFlow(
  {
    name: 'readExpenseReceiptFlow',
    inputSchema: ReadExpenseReceiptInputSchema,
    outputSchema: ReadExpenseReceiptOutputSchema,
  },
  async input => {
    const {output: expenseDetails} = await prompt(input);
    if (!expenseDetails) {
        throw new Error('Could not extract details from receipt');
    }
    
    const categoryInput: AutoCategorizeTransactionInput = {
        transactionDescription: expenseDetails.description,
        pastTransactions: pastTransactionsForAI,
    }

    const { category } = await autoCategorizeTransaction(categoryInput);

    return {
        ...expenseDetails,
        category: category,
    }
  }
);
