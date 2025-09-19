import { budgets } from '@/lib/data';
import { BudgetCard } from '@/components/budgets/budget-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function BudgetsPage() {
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {budgets.map((budget) => (
          <BudgetCard key={budget.id} budget={budget} />
        ))}
      </div>
    </div>
  );
}
