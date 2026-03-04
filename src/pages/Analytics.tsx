import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { SpendingPieChart } from '@/components/charts/SpendingPieChart';
import { IncomeExpenseChart } from '@/components/charts/IncomeExpenseChart';
import { useTransactions } from '@/hooks/useTransactions';
import { TrendingUp, TrendingDown, Percent, Calculator } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';

export default function Analytics() {
  const { stats } = useTransactions();

  const savingsRate = stats.totalIncome > 0 
    ? ((stats.totalIncome - stats.totalExpenses) / stats.totalIncome * 100).toFixed(1)
    : '0';

  const avgDailySpending = (stats.totalExpenses / 30).toFixed(2);

  return (
    <AppLayout>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">Detailed insights into your finances</p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Savings Rate"
            value={`${savingsRate}%`}
            icon={Percent}
            variant={parseFloat(savingsRate) > 20 ? 'success' : 'warning'}
          />
          <StatCard
            title="Avg Daily Spending"
            value={`₹${avgDailySpending}`}
            icon={Calculator}
            variant="default"
          />
          <StatCard
            title="Highest Expense"
            value={Object.entries(stats.spendingByCategory).length > 0 
              ? Object.entries(stats.spendingByCategory)
                  .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'
              : 'N/A'
            }
            icon={TrendingUp}
            variant="danger"
          />
          <StatCard
            title="Categories Used"
            value={Object.keys(stats.spendingByCategory).length.toString()}
            subtitle="out of 5 categories"
            icon={TrendingDown}
            variant="default"
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <SpendingPieChart data={stats.spendingByCategory} />
          <IncomeExpenseChart income={stats.totalIncome} expenses={stats.totalExpenses} />
        </div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold mb-6">Category Breakdown</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.budgetsWithSpending.map((budget, index) => (
              <motion.div
                key={budget.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-xl p-4 text-center"
              >
                <p className="text-sm text-muted-foreground">{budget.category}</p>
                <p className="text-2xl font-bold mt-2">₹{budget.spent.toFixed(0)}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {budget.percentage.toFixed(0)}% of budget
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
