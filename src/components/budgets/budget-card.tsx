import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { Budget } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MoreHorizontal } from 'lucide-react';

export function BudgetCard({ budget }: { budget: Budget }) {
  const percentage = (budget.spent / budget.limit) * 100;
  const remaining = budget.limit - budget.spent;

  const getProgressColor = (percentage: number) => {
    if (percentage > 90) return 'bg-red-500';
    if (percentage > 75) return 'bg-yellow-500';
    return 'bg-primary';
  };

  const remainingDays = 30 - new Date().getDate(); // Simple approximation

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
            <div>
                <CardTitle>{budget.category}</CardTitle>
                <CardDescription>Monthly Budget</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
                <MoreHorizontal className="h-4 w-4" />
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">${budget.spent.toLocaleString()}</div>
        <p className="text-sm text-muted-foreground">spent of ${budget.limit.toLocaleString()}</p>
        <Progress value={percentage} className="mt-4 h-2" indicatorClassName={cn(getProgressColor(percentage))} />
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
            {remaining >= 0 ? `$${remaining.toLocaleString()} left` : `$${Math.abs(remaining).toLocaleString()} over`} for the next {remainingDays} days.
        </p>
      </CardFooter>
    </Card>
  );
}
