import { SummaryCards } from '@/components/dashboard/summary-cards';
import { SpendingChart } from '@/components/dashboard/spending-chart';
import { BudgetProgress } from '@/components/dashboard/budget-progress';
import { GoalsOverview } from '@/components/dashboard/goals-overview';
import { getTransactions, getBudgets, getGoals, getAccounts } from '@/lib/firestore-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default async function DashboardPage() {
  const transactions = await getTransactions();
  const budgets = await getBudgets();
  const goals = await getGoals();
  const accounts = await getAccounts();
  const recentTransactions = transactions.slice(0, 5);
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Here's a summary of your financial activity.</p>
      </div>
      
      <SummaryCards transactions={transactions} accounts={accounts} />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SpendingChart transactions={transactions} />
        </div>
        <div className="lg:col-span-2">
          <BudgetProgress budgets={budgets} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map(t => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.description}</TableCell>
                    <TableCell><Badge variant="secondary">{t.category}</Badge></TableCell>
                    <TableCell>{format(new Date(t.date), 'MMM dd, yyyy')}</TableCell>
                    <TableCell className={`text-right font-medium ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <GoalsOverview goals={goals} />
      </div>
    </div>
  );
}
