import { motion } from 'framer-motion';
import { Wallet, DollarSign, TrendingUp, Target } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { BudgetProgress } from '@/components/dashboard/BudgetProgress';
import { SpendingPieChart } from '@/components/charts/SpendingPieChart';
import { IncomeExpenseChart } from '@/components/charts/IncomeExpenseChart';
import { useTransactions } from '@/hooks/useTransactions';

export default function Dashboard() {
  const { stats } = useTransactions();

  return (
    <AppLayout>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here's your financial overview.</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Balance"
            value={`₹${stats.totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            icon={Wallet}
            variant="primary"
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatCard
            title="Monthly Income"
            value={`₹${stats.totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            icon={TrendingUp}
            variant="success"
          />
          <StatCard
            title="Monthly Spending"
            value={`₹${stats.totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            icon={DollarSign}
            variant={stats.totalExpenses > stats.totalBudget * 0.8 ? 'warning' : 'default'}
          />
          <StatCard
            title="Budget Remaining"
            value={`₹${Math.max(0, stats.budgetRemaining).toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            subtitle={`of ₹${stats.totalBudget.toLocaleString('en-US')} total`}
            icon={Target}
            variant={stats.budgetRemaining < 0 ? 'danger' : 'default'}
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <SpendingPieChart data={stats.spendingByCategory} />
          <IncomeExpenseChart income={stats.totalIncome} expenses={stats.totalExpenses} />
        </div>

        {/* Budget Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold mb-6">Budget Progress</h3>
          <div className="space-y-6">
            {stats.budgetsWithSpending.map((budget, index) => (
              <motion.div
                key={budget.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <BudgetProgress
                  category={budget.category}
                  spent={budget.spent}
                  limit={budget.limit}
                  percentage={budget.percentage}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
