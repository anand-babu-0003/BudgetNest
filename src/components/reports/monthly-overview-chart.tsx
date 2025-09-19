'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Transaction } from '@/lib/types';
import { useMemo } from 'react';
import { format, startOfMonth, parseISO } from 'date-fns';

export function MonthlyOverviewChart({ transactions }: { transactions: Transaction[] }) {
  const monthlyData = useMemo(() => {
    const dataByMonth: Record<string, { income: number; expense: number }> = {};

    transactions.forEach(t => {
      const monthKey = format(startOfMonth(parseISO(t.date)), 'MMM yyyy');
      if (!dataByMonth[monthKey]) {
        dataByMonth[monthKey] = { income: 0, expense: 0 };
      }
      dataByMonth[monthKey][t.type] += t.amount;
    });

    return Object.entries(dataByMonth)
      .map(([month, totals]) => ({ month, ...totals }))
      .reverse(); // Show most recent months first
  }, [transactions]);

  if (monthlyData.length === 0) {
      return (
          <Card>
               <CardHeader>
                <CardTitle>Income vs. Expense</CardTitle>
                 <CardDescription>A comparison of your monthly cash flow.</CardDescription>
               </CardHeader>
                <CardContent className="flex h-[300px] w-full items-center justify-center">
                    <p className="text-muted-foreground">No transaction data available.</p>
                </CardContent>
          </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Income vs. Expense</CardTitle>
        <CardDescription>A comparison of your monthly cash flow.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <XAxis
              dataKey="month"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--secondary))' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                      <p className="font-bold mb-2">{label}</p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <div className="flex items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--chart-2))] mr-2"></div>
                            <span className="text-sm text-muted-foreground">Income</span>
                        </div>
                        <span className="font-bold text-right text-green-600">
                            ${(payload[0].value as number).toFixed(2)}
                        </span>
                         <div className="flex items-center">
                            <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--chart-1))] mr-2"></div>
                            <span className="text-sm text-muted-foreground">Expense</span>
                        </div>
                         <span className="font-bold text-right text-red-600">
                           ${(payload[1].value as number).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Legend iconSize={10} />
            <Bar dataKey="income" fill="hsl(var(--chart-2))" name="Income" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" fill="hsl(var(--chart-1))" name="Expense" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
