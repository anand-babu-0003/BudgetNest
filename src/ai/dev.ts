import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-insights.ts';
import '@/ai/flows/auto-categorize-transactions.ts';
import '@/ai/flows/read-expense-receipt.ts';
