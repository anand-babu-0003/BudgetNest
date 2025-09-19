'use server';

import { addDoc, collection, serverTimestamp, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { autoCategorizeTransaction } from '@/ai/flows/auto-categorize-transactions';
import { generatePersonalizedInsights } from '@/ai/flows/generate-personalized-insights';
import { readExpenseReceipt as readExpenseReceiptFlow } from '@/ai/flows/read-expense-receipt';
import { getGoals, getPastTransactionsForAI, getTransactions } from './firestore-data';
import { db } from './firebase';
import { auth } from 'firebase-admin';
import { revalidatePath } from 'next/cache';
import type { Account, Budget, Goal } from './types';

export async function suggestCategory(transactionDescription: string) {
  try {
    const pastTransactions = await getPastTransactionsForAI();
    const result = await autoCategorizeTransaction({
      transactionDescription,
      pastTransactions: pastTransactions,
    });
    return { category: result.category };
  } catch (error) {
    console.error('Error suggesting category:', error);
    return { category: null, error: 'Failed to suggest category.' };
  }
}

export async function getPersonalizedInsights() {
    try {
        const transactions = await getTransactions();
        const goals = await getGoals();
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
        const pastTransactions = await getPastTransactionsForAI();
        const result = await readExpenseReceiptFlow({ receiptDataUri, pastTransactions });
        return { data: result };
    } catch (error) {
        console.error('Error reading expense receipt:', error);
        return { data: null, error: 'Failed to read receipt.' };
    }
}

async function getCurrentUser() {
    const user = auth().currentUser;
    if (!user) {
        throw new Error('User not authenticated');
    }
    return user;
}


export async function addTransaction(transaction: {
    type: 'income' | 'expense';
    description: string;
    amount: number;
    category: string;
    date: string;
}) {
    try {
        const user = await getCurrentUser();
        await addDoc(collection(db, `users/${user.uid}/transactions`), {
            ...transaction,
            createdAt: serverTimestamp(),
        });
        revalidatePath('/(app)/transactions');
        revalidatePath('/(app)/dashboard');
        revalidatePath('/(app)/budgets');
        return { success: true };
    } catch (error) {
        console.error('Error adding transaction:', error);
        return { success: false, error: 'Failed to add transaction.' };
    }
}

export async function addAccount(account: Omit<Account, 'id'>) {
    try {
        const user = await getCurrentUser();
        await addDoc(collection(db, `users/${user.uid}/accounts`), {
            ...account,
            createdAt: serverTimestamp(),
        });
        revalidatePath('/(app)/accounts');
        revalidatePath('/(app)/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error adding account:', error);
        return { success: false, error: 'Failed to add account.' };
    }
}

export async function updateAccount(accountId: string, account: Omit<Account, 'id'>) {
    try {
        const user = await getCurrentUser();
        const accountRef = doc(db, `users/${user.uid}/accounts`, accountId);
        await updateDoc(accountRef, account);
        revalidatePath('/(app)/accounts');
        revalidatePath('/(app)/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error updating account:', error);
        return { success: false, error: 'Failed to update account.' };
    }
}

export async function deleteAccount(accountId: string) {
    try {
        const user = await getCurrentUser();
        const accountRef = doc(db, `users/${user.uid}/accounts`, accountId);
        await deleteDoc(accountRef);
        revalidatePath('/(app)/accounts');
        revalidatePath('/(app)/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error deleting account:', error);
        return { success: false, error: 'Failed to delete account.' };
    }
}


export async function addBudget(budget: Omit<Budget, 'id' | 'spent'>) {
    try {
        const user = await getCurrentUser();
        await addDoc(collection(db, `users/${user.uid}/budgets`), {
            ...budget,
            spent: 0, // Initialize spent to 0
            createdAt: serverTimestamp(),
        });
        revalidatePath('/(app)/budgets');
        revalidatePath('/(app)/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error adding budget:', error);
        return { success: false, error: 'Failed to add budget.' };
    }
}

export async function addGoal(goal: {
    name: string;
    targetAmount: number;
    currentAmount: number;
    deadline: string;
}) {
     try {
        const user = await getCurrentUser();
        await addDoc(collection(db, `users/${user.uid}/goals`), {
            ...goal,
            createdAt: serverTimestamp(),
        });
        revalidatePath('/(app)/goals');
        revalidatePath('/(app)/dashboard');
        return { success: true };
    } catch (error) {
        console.error('Error adding goal:', error);
        return { success: false, error: 'Failed to add goal.' };
    }
}
