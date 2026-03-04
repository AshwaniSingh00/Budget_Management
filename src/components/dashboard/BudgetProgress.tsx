import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface BudgetProgressProps {
  category: string;
  spent: number;
  limit: number;
  percentage: number;
}

export function BudgetProgress({ category, spent, limit, percentage }: BudgetProgressProps) {
  const isWarning = percentage >= 80;
  const isOverBudget = percentage >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{category}</span>
          {isWarning && (
            <span className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
              isOverBudget 
                ? 'bg-destructive/20 text-destructive' 
                : 'bg-yellow-500/20 text-yellow-400'
            )}>
              <AlertTriangle className="h-3 w-3" />
              {isOverBudget ? 'Over Budget' : 'Warning'}
            </span>
          )}
        </div>
        <span className="text-sm text-muted-foreground">
          ${spent.toFixed(2)} / ${limit.toFixed(2)}
        </span>
      </div>
      <Progress 
        value={Math.min(percentage, 100)} 
        className={cn(
          'h-2',
          isOverBudget && '[&>div]:bg-destructive',
          isWarning && !isOverBudget && '[&>div]:bg-yellow-500',
          !isWarning && '[&>div]:bg-primary'
        )}
      />
    </motion.div>
  );
}
