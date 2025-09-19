import { getTransactions } from '@/lib/firestore-data';
import { SpendingChart } from '@/components/dashboard/spending-chart';
import { MonthlyOverviewChart } from '@/components/reports/monthly-overview-chart';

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

      <div className="grid gap-8 lg:grid-cols-2">
        <SpendingChart transactions={transactions} />
        <MonthlyOverviewChart transactions={transactions} />
      </div>
    </div>
  );
}
