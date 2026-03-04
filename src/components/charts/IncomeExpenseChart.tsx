import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface IncomeExpenseChartProps {
  income: number;
  expenses: number;
}

export function IncomeExpenseChart({ income, expenses }: IncomeExpenseChartProps) {
  const data = [
    {
      name: 'This Month',
      Income: income,
      Expenses: expenses,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl p-6"
    >
      <h3 className="text-lg font-semibold mb-4">Income vs Expenses</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 22%)" />
            <XAxis type="number" stroke="hsl(215 20% 65%)" tickFormatter={(v) => `$${v}`} />
            <YAxis type="category" dataKey="name" stroke="hsl(215 20% 65%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 14%)',
                border: '1px solid hsl(217 33% 22%)',
                borderRadius: '0.5rem',
              }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
            />
            <Legend />
            <Bar dataKey="Income" fill="#22c55e" radius={[0, 4, 4, 0]} />
            <Bar dataKey="Expenses" fill="#ef4444" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
