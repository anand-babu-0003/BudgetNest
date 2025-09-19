
import { collection, getDocs, query, where, orderBy, limit, writeBatch, documentId } from 'firebase/firestore';
import { db } from './firebase';
import { auth } from 'firebase-admin';
import { Transaction, Budget, Goal, Account } from './types';

async function getCurrentUser() {
    const user = auth().currentUser;
    if (!user) {
        throw new Error('User not authenticated');
    }
    return user;
}

export async function getTransactions(): Promise<Transaction[]> {
    const user = await getCurrentUser();
    const q = query(
        collection(db, `users/${user.uid}/transactions`),
        orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            date: data.date, // Timestamps will be converted to string on serialization
        } as Transaction;
    });
}

export async function getAccounts(): Promise<Account[]> {
    const user = await getCurrentUser();
    const q = query(collection(db, `users/${user.uid}/accounts`));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
    } as Account));
}

export async function getBudgets(): Promise<Budget[]> {
    const user = await getCurrentUser();
    const budgetsQuery = query(collection(db, `users/${user.uid}/budgets`));
    const budgetsSnapshot = await getDocs(budgetsQuery);
    const budgets = budgetsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Budget));

    if (budgets.length === 0) {
        return [];
    }

    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();

    const transactionsQuery = query(
        collection(db, `users/${user.uid}/transactions`),
        where('type', '==', 'expense'),
        where('date', '>=', startOfMonth)
    );
    const transactionsSnapshot = await getDocs(transactionsQuery);
    const recentExpenses = transactionsSnapshot.docs.map(doc => doc.data() as Transaction);

    const spendingByCategory = new Map<string, number>();
    for (const expense of recentExpenses) {
        spendingByCategory.set(expense.category, (spendingByCategory.get(expense.category) || 0) + expense.amount);
    }
    
    let needsUpdate = false;
    const batch = writeBatch(db);

    const updatedBudgets = budgets.map(budget => {
        const spent = spendingByCategory.get(budget.category) || 0;
        if (budget.spent !== spent) {
            const budgetRef = collection(db, `users/${user.uid}/budgets`).doc(budget.id);
            batch.update(budgetRef, { spent });
            needsUpdate = true;
        }
        return { ...budget, spent };
    });
    
    if (needsUpdate) {
        await batch.commit();
    }

    return updatedBudgets;
}


export async function getGoals(): Promise<Goal[]> {
    const user = await getCurrentUser();
    const q = query(
        collection(db, `users/${user.uid}/goals`)
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
        } as Goal;
    });
}


export async function getPastTransactionsForAI(): Promise<{ description: string; category: string; }[]> {
    const user = await getCurrentUser();
    const q = query(
        collection(db, `users/${user.uid}/transactions`),
        orderBy('date', 'desc'),
        limit(20) // Get last 20 transactions for AI context
    );
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            description: data.description,
            category: data.category,
        };
    });
}
