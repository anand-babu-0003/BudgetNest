import { getBudgets } from '@/lib/firestore-data';
import { BudgetCard } from '@/components/budgets/budget-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddBudgetSheet } from '@/components/budgets/add-budget-sheet';

export default async function BudgetsPage() {
  const budgets = await getBudgets();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">Manage your monthly spending limits.</p>
        </div>
        <AddBudgetSheet />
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
            <div className="text-center py-10">
              <p className="text-muted-foreground mb-4">
                You haven't created any budgets yet.
              </p>
              <AddBudgetSheet />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
