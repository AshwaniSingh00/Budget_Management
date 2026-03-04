import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import { TransactionTable } from '@/components/transactions/TransactionTable';
import { AddTransactionDialog } from '@/components/transactions/AddTransactionDialog';
import { useTransactions } from '@/hooks/useTransactions';

export default function Transactions() {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();

  return (
    <AppLayout>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold">Transactions</h1>
            <p className="text-muted-foreground mt-1">Manage your income and expenses</p>
          </div>
          <AddTransactionDialog onAdd={addTransaction} />
        </motion.div>

        <TransactionTable
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </div>
    </AppLayout>
  );
}
