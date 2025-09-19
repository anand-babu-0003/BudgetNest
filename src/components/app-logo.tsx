import { TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-lg font-semibold tracking-tight", className)}>
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <TrendingUp className="h-5 w-5" />
      </div>
      <span className="text-foreground">FinanceFlow</span>
    </Link>
  );
}
