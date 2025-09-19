'use server';

import { autoCategorizeTransaction } from '@/ai/flows/auto-categorize-transactions';
import { generatePersonalizedInsights } from '@/ai/flows/generate-personalized-insights';
import { readExpenseReceipt as readExpenseReceiptFlow } from '@/ai/flows/read-expense-receipt';
import { transactions, goals, pastTransactionsForAI } from '@/lib/data';

export async function suggestCategory(transactionDescription: string) {
  try {
    const result = await autoCategorizeTransaction({
      transactionDescription,
      pastTransactions: pastTransactionsForAI,
    });
    return { category: result.category };
  } catch (error) {
    console.error('Error suggesting category:', error);
    return { category: null, error: 'Failed to suggest category.' };
  }
}

export async function getPersonalizedInsights() {
    try {
        const result = await generatePersonalizedInsights({
            spendingData: JSON.stringify(transactions),
            financialGoals: JSON.stringify(goals),
        });
        return { insights: result.insights };
    } catch (error) {
        console.error('Error generating insights:', error);
        return { insights: null, error: 'Failed to generate insights.' };
    }
}

export async function readExpenseReceipt(receiptDataUri: string) {
    try {
        const result = await readExpenseReceiptFlow({ receiptDataUri });
        return { data: result };
    } catch (error) {
        console.error('Error reading expense receipt:', error);
        return { data: null, error: 'Failed to read receipt.' };
    }
}
