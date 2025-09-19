import { ExpenseReader } from "@/components/expense-reader/expense-reader";

export default function ExpenseReaderPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Expense Reader</h1>
        <p className="text-muted-foreground">
          Upload a receipt and let AI extract the details for you.
        </p>
      </div>
      <ExpenseReader />
    </div>
  );
}
