'use client';

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Transaction } from '@/lib/types';
import { useMemo } from 'react';
import { useTheme } from 'next-themes';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const CHART_COLORS = {
  light: [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
    '#a1a1aa', // zinc-400
    '#52525b', // zinc-600
  ],
  dark: [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
    '#71717a', // zinc-500
    '#a1a1aa', // zinc-400
  ]
};

export function SpendingChart({ transactions }: { transactions: Transaction[] }) {
  const { resolvedTheme } = useTheme();
  const colors = CHART_COLORS[resolvedTheme as keyof typeof CHART_COLORS || 'light'];

  const spendingData = useMemo(() => {
    const categorySpending = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        if (!acc[t.category]) {
          acc[t.category] = 0;
        }
        acc[t.category] += t.amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(categorySpending)
      .map(([name, value]) => ({ name, value }))
      .sort((a,b) => b.value - a.value);
  }, [transactions]);
  
  const chartConfig = useMemo(() => {
     if (!spendingData) return {};
     return spendingData.reduce((acc, {name}) => {
       acc[name] = { label: name };
       return acc;
     }, {} as any)
  }, [spendingData]);

  if(spendingData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
          <CardDescription>Your spending activity will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[300px] w-full items-center justify-center">
            <p className="text-muted-foreground">No spending data for this period.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
        <CardDescription>A breakdown of your expenses for the current month.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[300px]">
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="name" />}
            />
            <Pie
              data={spendingData}
              dataKey="value"
              nameKey="name"
              innerRadius="50%"
              strokeWidth={5}
            >
              {spendingData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{paddingTop: 20}}
              iconSize={10}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
