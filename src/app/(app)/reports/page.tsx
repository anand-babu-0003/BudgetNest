import { getTransactions } from '@/lib/firestore-data';
import { SpendingChart } from '@/components/dashboard/spending-chart';

export default async function ReportsPage() {
  const transactions = await getTransactions();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Analyze your spending and income with detailed reports.
        </p>
      </div>

      <div className="grid gap-8">
        <SpendingChart transactions={transactions} />
      </div>
    </div>
  );
}
