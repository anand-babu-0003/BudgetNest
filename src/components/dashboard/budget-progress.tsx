import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Budget } from '@/lib/types';
import { cn } from '@/lib/utils';

export function BudgetProgress({ budgets }: { budgets: Budget[] }) {
  
  const getProgressColor = (percentage: number) => {
    if (percentage > 90) return 'bg-red-500';
    if (percentage > 75) return 'bg-yellow-500';
    return 'bg-primary';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Progress</CardTitle>
        <CardDescription>Your spending vs. your set limits.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgets.map((budget) => {
          const percentage = (budget.spent / budget.limit) * 100;
          return (
            <div key={budget.id}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">{budget.category}</span>
                <span className="text-sm text-muted-foreground">
                  ${budget.spent.toFixed(0)} / ${budget.limit.toFixed(0)}
                </span>
              </div>
              <Progress value={percentage} indicatorClassName={cn(getProgressColor(percentage))} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
