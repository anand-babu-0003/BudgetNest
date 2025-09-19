import { getBudgets } from '@/lib/firestore-data';
import { BudgetCard } from '@/components/budgets/budget-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function BudgetsPage() {
  const budgets = await getBudgets();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">Manage your monthly spending limits.</p>
        </div>
        <Button disabled>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Budget
        </Button>
      </div>

      {budgets.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {budgets.map((budget) => (
            <BudgetCard key={budget.id} budget={budget} />
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Budgets Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">You haven't created any budgets yet. Click the "New Budget" button to get started.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
