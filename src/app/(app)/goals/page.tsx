import { getGoals } from '@/lib/firestore-data';
import { GoalCard } from '@/components/goals/goal-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AddGoalSheet } from '@/components/goals/add-goal-sheet';

export default async function GoalsPage() {
  const goals = await getGoals();
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground">Track your progress towards your dreams.</p>
        </div>
        <AddGoalSheet />
      </div>

      {goals.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Goals Found</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-center py-10">
              <p className="text-muted-foreground mb-4">
                You haven't set any goals yet.
              </p>
              <AddGoalSheet />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
