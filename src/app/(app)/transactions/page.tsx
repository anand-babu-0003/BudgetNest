import { getTransactions } from "@/lib/firestore-data";
import { TransactionsTable } from "@/components/transactions/transactions-table";
import { AddTransactionSheet } from "@/components/transactions/add-transaction-sheet";

export default async function TransactionsPage() {
  const transactions = await getTransactions();
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">View and manage all your income and expenses.</p>
        </div>
        <AddTransactionSheet />
      </div>
      <TransactionsTable data={transactions} />
    </div>
  );
}
