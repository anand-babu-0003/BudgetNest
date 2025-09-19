import { InsightsGenerator } from '@/components/insights/insights-generator';

export default function InsightsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI-Powered Insights</h1>
        <p className="text-muted-foreground">
          Get personalized recommendations based on your spending and goals.
        </p>
      </div>
      <InsightsGenerator />
    </div>
  );
}
