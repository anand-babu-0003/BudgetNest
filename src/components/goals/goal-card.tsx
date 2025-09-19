import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { Goal } from '@/lib/types';
import { differenceInMonths, format } from 'date-fns';
import { Target, MoreHorizontal } from 'lucide-react';

export function GoalCard({ goal }: { goal: Goal }) {
  const percentage = (goal.currentAmount / goal.targetAmount) * 100;
  const monthsLeft = differenceInMonths(new Date(goal.deadline), new Date());
  
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-secondary p-3 rounded-full">
                <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle>{goal.name}</CardTitle>
                <CardDescription>Target: {format(new Date(goal.deadline), 'MMM yyyy')}</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" disabled>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="text-3xl font-bold">${goal.currentAmount.toLocaleString()}</div>
        <p className="text-sm text-muted-foreground">saved of ${goal.targetAmount.toLocaleString()}</p>
        <Progress value={percentage} className="mt-4 h-2" indicatorClassName="bg-accent" />
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
            {monthsLeft > 0 ? `${monthsLeft} months remaining.` : 'Deadline passed.'}
        </p>
      </CardFooter>
    </Card>
  );
}
